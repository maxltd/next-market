import { FC, ReactNode, SVGProps, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

import { InputCloseOutlineIcon } from '@/uix/icons/InputCloseOutlineIcon';

type TModalBasicProps = {
  className?: string;
  preset?: string;
  visible?: boolean;
  onClose?: () => void;
  children?: ReactNode;
  heading?: ReactNode;
  closeIcon?: FC<SVGProps<SVGSVGElement>>;
  portalToSelector?: string;
};

let lastZIndex = 9999;

export const presetsModalBasic: Record<string, Partial<TModalBasicProps>> = {};

export const ModalBasic: FC<TModalBasicProps> = (props) => {
  const preset = (props.preset ? presetsModalBasic[props.preset] : null) || {};
  const CloseIcon = props.closeIcon || preset.closeIcon || InputCloseOutlineIcon;
  const heading = props.heading || preset.heading;
  const portalToSelector = props.portalToSelector || preset.portalToSelector;
  const portalToNode =
    portalToSelector && typeof window !== 'undefined'
      ? portalToSelector === 'body'
        ? document.body
        : document.querySelector(portalToSelector)
      : null;

  const [zIndex, setZIndex] = useState(lastZIndex);

  useEffect(() => {
    if (props.visible) {
      lastZIndex++;
      setZIndex(lastZIndex);
    }
  }, [props.visible]);

  const modal = (
    <section
      className={
        'uix-modal-basic' +
        (props.visible ? ' uix--visible' : '') +
        (preset.className ? ' ' + preset.className : '') +
        (props.className ? ' ' + props.className : '')
      }
      style={props.visible ? { zIndex } : {}}
      onClick={(e) => {
        if (e.target === e.currentTarget && props.onClose) {
          props.onClose();
        }
      }}
    >
      <div className="uix-modal-basic__modal">
        <div
          className="uix-modal-basic__close"
          onClick={() => {
            if (props.onClose) {
              props.onClose();
            }
          }}
        >
          <CloseIcon />
        </div>

        {!!heading && <div className="uix-modal-basic__heading">{heading}</div>}

        <div className="uix-modal-basic__body">{props.children}</div>
      </div>
    </section>
  );

  return portalToNode ? createPortal(modal, portalToNode) : modal;
};
