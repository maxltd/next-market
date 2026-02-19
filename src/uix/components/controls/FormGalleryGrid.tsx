import { FC, SVGProps, useRef } from 'react';

import type { TFormController, TFormFile } from '../../forms/types';
import { TrashOutlineIcon } from '../../icons/TrashOutlineIcon';

type TFormGalleryGridProps = {
  className?: string;
  controller?: TFormController | null;
  preset?: string;
  onChange?: (value: TFormFile[]) => void;
  value?: TFormFile[];
  deleteIcon?: FC<SVGProps<SVGSVGElement>>;
  hideIfEmpty?: boolean;
  disabled?: boolean;
};

export const presetsFormGalleryGrid: Record<string, Partial<TFormGalleryGridProps>> = {};

export const FormGalleryGrid: FC<TFormGalleryGridProps> = (props) => {
  const preset = (props.preset ? presetsFormGalleryGrid[props.preset] : null) || {};
  const disabled = props.disabled || preset.disabled;
  const controller = props.controller || preset.controller;
  const value = (props.value ||
    (controller && Array.isArray(controller.value) ? controller.value : []) ||
    []) as TFormFile[];
  const DeleteIcon = props.deleteIcon || preset.deleteIcon || TrashOutlineIcon;

  const fileBackgrounds = useRef<Record<string, string>>({});

  if ((props.hideIfEmpty || preset.hideIfEmpty) && !value.length) {
    return null;
  }

  return (
    <div
      className={
        'uix-form-gallery-grid' +
        (disabled ? ' uix--disabled' : '') +
        (preset.className ? ' ' + preset.className : '') +
        (props.className ? ' ' + props.className : '')
      }
    >
      {value.map((file) => {
        if (file.file && !fileBackgrounds.current[file.id]) {
          fileBackgrounds.current[file.id] = URL.createObjectURL(file.file);
        }

        return (
          <div
            key={file.id}
            className="uix-form-gallery-grid__file"
            style={
              file.path || file.file
                ? {
                    backgroundImage: `url(${file.path || fileBackgrounds.current[file.id]})`
                  }
                : {}
            }
          >
            <div className="uix-form-gallery-grid__file-overlay">
              <div
                className="uix-form-gallery-grid__file-icon"
                onClick={() => {
                  const newValue = value.filter((f) => f.id !== file.id);

                  if (controller) {
                    controller.onChange(newValue);
                  } else if (props.onChange) {
                    props.onChange(newValue);
                  }
                }}
              >
                <DeleteIcon />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
