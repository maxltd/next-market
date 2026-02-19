import Image from 'next/image';
import { FC, useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';

import { imageLoader } from '@/fsd/shared/helpers/images';
import { NextJsImage } from '@/fsd/shared/ui/NextJsImage';

import 'yet-another-react-lightbox/styles.css';

import s from './Slide.module.scss';

interface IProps {
  path: string;
  withLightbox?: boolean;
}

export const Slide: FC<IProps> = ({ path, withLightbox = false }) => {
  const [previewOpened, setPreviewOpened] = useState(false);
  const fullSizeImage = imageLoader({ src: path });

  return (
    <div className={s.slide} onClick={() => setPreviewOpened(true)}>
      <Image src={path || ''} alt="" width={98} height={98} />

      {withLightbox && (
        <Lightbox
          open={previewOpened}
          close={() => setPreviewOpened(false)}
          slides={[{ src: fullSizeImage }]}
          render={{
            // @ts-expect-error
            slide: NextJsImage,
            buttonPrev: () => null,
            buttonNext: () => null
          }}
          plugins={[Zoom]}
          carousel={{
            finite: true
          }}
        />
      )}
    </div>
  );
};
