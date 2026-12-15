import { PlusSmallIcon } from "@heroicons/react/24/outline";
import { Form } from "components/ResumeForm/Form";
import {
  BulletListIconButton,
  DeleteIconButton,
  MoveIconButton,
} from "components/ResumeForm/Form/IconButton";
import { BulletListTextarea } from "components/ResumeForm/Form/InputGroup";
import { useAppDispatch, useAppSelector } from "lib/redux/hooks";
import {
  addCustomSection,
  changeCustom,
  changeCustomSection,
  deleteCustomSection,
  moveCustomSection,
  selectCustom,
  selectCustomSections,
} from "lib/redux/resumeSlice";
import {
  selectShowBulletPoints,
  changeShowBulletPoints,
} from "lib/redux/settingsSlice";

export const CustomForm = () => {
  const custom = useAppSelector(selectCustom);
  const customSections = useAppSelector(selectCustomSections);
  const dispatch = useAppDispatch();
  const { descriptions } = custom;
  const form = "custom";
  const showBulletPoints = useAppSelector(selectShowBulletPoints(form));

  const handleCustomChange = (field: "descriptions", value: string[]) => {
    dispatch(changeCustom({ field, value }));
  };

  const handleShowBulletPoints = (value: boolean) => {
    dispatch(changeShowBulletPoints({ field: form, value }));
  };

  return (
    <Form form={form}>
      <div className="col-span-full grid grid-cols-6 gap-3">
        <div className="relative col-span-full">
          <BulletListTextarea
            label="Custom Textbox"
            labelClassName="col-span-full"
            name="descriptions"
            placeholder="Bullet points"
            value={descriptions}
            onChange={handleCustomChange}
            showBulletPoints={showBulletPoints}
          />
          <div className="absolute left-[7.7rem] top-[0.07rem]">
            <BulletListIconButton
              showBulletPoints={showBulletPoints}
              onClick={handleShowBulletPoints}
            />
          </div>
        </div>
      </div>

      {customSections.map((section, idx) => (
        <div key={idx}>
          <div className="mb-4 mt-6 border-t-2 border-dotted border-gray-200" />
          <div className="relative grid grid-cols-6 gap-3">
            <div className="col-span-full flex items-center justify-between gap-2">
              <input
                type="text"
                aria-label="Section heading"
                className="block w-full border-b border-gray-200 text-base font-semibold tracking-wide text-gray-900 outline-none hover:border-gray-300 focus:border-gray-400"
                value={section.heading}
                placeholder="Section heading, e.g. Certifications"
                onChange={(e) =>
                  dispatch(
                    changeCustomSection({
                      idx,
                      field: "heading",
                      value: e.target.value,
                    }),
                  )
                }
              />
              <div className="flex items-center gap-0.5">
                {idx > 0 && (
                  <MoveIconButton
                    type="up"
                    size="small"
                    onClick={() =>
                      dispatch(moveCustomSection({ idx, direction: "up" }))
                    }
                  />
                )}
                {idx < customSections.length - 1 && (
                  <MoveIconButton
                    type="down"
                    size="small"
                    onClick={() =>
                      dispatch(moveCustomSection({ idx, direction: "down" }))
                    }
                  />
                )}
                <DeleteIconButton
                  onClick={() => dispatch(deleteCustomSection({ idx }))}
                  tooltipText="Delete section"
                />
              </div>
            </div>
            <div className="relative col-span-full">
              <BulletListTextarea
                label="Custom Textbox"
                labelClassName="col-span-full"
                name="descriptions"
                placeholder="Bullet points"
                value={section.descriptions}
                onChange={(field, value) =>
                  dispatch(changeCustomSection({ idx, field, value }))
                }
                showBulletPoints={section.showBulletPoints}
              />
              <div className="absolute left-[7.7rem] top-[0.07rem]">
                <BulletListIconButton
                  showBulletPoints={section.showBulletPoints}
                  onClick={(value) =>
                    dispatch(
                      changeCustomSection({
                        idx,
                        field: "showBulletPoints",
                        value,
                      }),
                    )
                  }
                />
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={() => dispatch(addCustomSection())}
          className="flex items-center rounded-md bg-white py-2 pl-3 pr-4 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
        >
          <PlusSmallIcon
            className="-ml-0.5 mr-1.5 h-5 w-5 text-gray-400"
            aria-hidden="true"
          />
          Add Section
        </button>
      </div>
    </Form>
  );
};
