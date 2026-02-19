import { FC, useEffect, useRef, useState } from 'react';

import { ChevronDownOutlineIcon } from '@/uix/icons/ChevronDownOutlineIcon';
import { CloseOutlineIcon } from '@/uix/icons/CloseOutlineIcon';
import { TFile } from '@/uix/types/files';

// eslint-disable-next-line import/no-unused-modules
export type TGallerySimpleProps = {
  className?: string;
  preset?: string;
  files?: TFile[] | null;
  emptyImagePath?: string;
};

// eslint-disable-next-line import/no-unused-modules
export const presetsGallerySimple: Record<string, Partial<TGallerySimpleProps>> = {};

const emptyArray: TFile[] = [];

export const GallerySimple: FC<TGallerySimpleProps> = (props) => {
  const preset = (props.preset ? presetsGallerySimple[props.preset] : null) || {};
  const emptyImagePath = props.emptyImagePath || preset.emptyImagePath;
  const files = props.files || preset.files || emptyArray;
  const filesLength = files.length;

  const [activeSlideId, setActiveSlideId] = useState(filesLength ? files[0].id : '');
  const [activeImagePath, setActiveImagePath] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [hasArrows, setHasArrows] = useState(false);

  const isFirstSlideSelected = files[0] && files[0].id === activeSlideId;
  const isLastSlideSelected = files[filesLength - 1] && files[filesLength - 1].id === activeSlideId;

  const slidesInnerRef = useRef<HTMLDivElement | null>(null);
  const slidesContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (files.length) {
      if ((activeSlideId && !files.find((f) => f.id === activeSlideId)) || !activeSlideId) {
        setActiveSlideId(files[0].id);
      }
    } else if (activeSlideId) {
      setActiveSlideId('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [files]);

  useEffect(() => {
    if (typeof window !== 'undefined' && slidesInnerRef.current && slidesContainerRef.current) {
      const resizeObserver = new ResizeObserver(() => {
        if (slidesInnerRef.current && slidesContainerRef.current) {
          setHasArrows(
            slidesInnerRef.current.scrollHeight > slidesContainerRef.current.clientHeight
          );
        }
      });

      const mutationObserver = new MutationObserver(() => {
        if (slidesInnerRef.current && slidesContainerRef.current) {
          setHasArrows(
            slidesInnerRef.current.scrollHeight > slidesContainerRef.current.clientHeight
          );
        }
      });

      resizeObserver.observe(slidesInnerRef.current);
      mutationObserver.observe(slidesInnerRef.current, { childList: true, subtree: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slidesInnerRef.current, slidesContainerRef.current]);

  useEffect(() => {
    const container = slidesInnerRef.current;

    if (
      typeof window !== 'undefined' &&
      container &&
      container.clientHeight < container.scrollHeight
    ) {
      const selectedFileIndex = files.findIndex((f) => f.id === activeSlideId);
      const slideNode =
        selectedFileIndex >= 0 ? (container.children[selectedFileIndex] as HTMLDivElement) : null;

      if (slideNode) {
        const slideBottomCoord = slideNode.offsetTop + slideNode.offsetHeight;

        if (slideBottomCoord > container.clientHeight + container.scrollTop) {
          container.scrollTop = slideBottomCoord - container.clientHeight;
        } else if (slideNode.offsetTop < container.scrollTop) {
          container.scrollTop = container.scrollTop - (container.scrollTop - slideNode.offsetTop);
        }
      }
    }
  }, [files, activeSlideId]);

  return (
    <section
      className={
        'uix-gallery-simple' +
        (filesLength > 1 ? ' uix--multiple' : '') +
        (filesLength === 0 ? ' uix--empty' : '') +
        (preset.className ? ' ' + preset.className : '') +
        (props.className ? ' ' + props.className : '')
      }
    >
      {filesLength <= 1 ? (
        <div className="uix-gallery-simple__single">
          {Boolean(filesLength || emptyImagePath) && (
            <picture>
              <img
                src={filesLength ? files[0].path : emptyImagePath}
                alt=""
                draggable="false"
                onClick={
                  filesLength
                    ? () => {
                        setActiveImagePath(files[0].path);
                        setIsModalVisible(true);
                      }
                    : undefined
                }
              />
            </picture>
          )}
        </div>
      ) : (
        <>
          <div className="uix-gallery-simple__slides">
            <div className="uix-gallery-simple__slides-container" ref={slidesContainerRef}>
              {hasArrows && (
                <div
                  className={
                    'uix-gallery-simple__slides-arrow uix--top' +
                    (isFirstSlideSelected ? ' uix--disabled' : '')
                  }
                  onClick={() => {
                    if (filesLength) {
                      const index = files.findIndex((f) => f.id === activeSlideId) - 1;
                      const file = files[index];

                      if (file) {
                        setActiveSlideId(file.id);
                      }
                    }
                  }}
                >
                  <ChevronDownOutlineIcon />
                </div>
              )}

              <div className="uix-gallery-simple__slides-inner" ref={slidesInnerRef}>
                {files.map((file) => (
                  <div
                    key={file.id}
                    className={
                      'uix-gallery-simple__slide' +
                      (activeSlideId === file.id ? ' uix--active' : '')
                    }
                    onClick={() => {
                      setActiveSlideId(file.id);
                    }}
                  >
                    <div className="uix-gallery-simple__slide-inner">
                      <picture>
                        <img src={file.path} alt="" draggable="false" />
                      </picture>
                    </div>
                  </div>
                ))}
              </div>

              {hasArrows && (
                <div
                  className={
                    'uix-gallery-simple__slides-arrow uix--bottom' +
                    (isLastSlideSelected ? ' uix--disabled' : '')
                  }
                  onClick={() => {
                    if (filesLength) {
                      const index = files.findIndex((f) => f.id === activeSlideId) + 1;
                      const file = files[index];

                      if (file) {
                        setActiveSlideId(file.id);
                      }
                    }
                  }}
                >
                  <ChevronDownOutlineIcon />
                </div>
              )}
            </div>
          </div>

          <div className="uix-gallery-simple__images">
            {files.map((file) => (
              <picture key={file.id}>
                <img
                  src={file.path}
                  className={
                    'uix-gallery-simple__image' + (activeSlideId === file.id ? ' uix--active' : '')
                  }
                  alt=""
                  draggable="false"
                  onClick={() => {
                    setActiveImagePath(file.path);
                    setIsModalVisible(true);
                  }}
                />
              </picture>
            ))}
          </div>
        </>
      )}

      <div
        className={'uix-gallery-simple__modal' + (isModalVisible ? ' uix--visible' : '')}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            setIsModalVisible(false);
          }
        }}
      >
        <div className="uix-gallery-simple__modal-inner">
          <div
            className="uix-gallery-simple__modal-close"
            onClick={() => {
              setIsModalVisible(false);
            }}
          >
            <CloseOutlineIcon />
          </div>

          <div className="uix-gallery-simple__modal-image-container">
            {Boolean(activeImagePath) && (
              <picture>
                <img src={activeImagePath} alt="" draggable="false" />
              </picture>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
