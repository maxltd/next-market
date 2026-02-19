import { MantineProvider, createTheme } from '@mantine/core';
import dayjs from 'dayjs';
import { Session } from 'next-auth';
import { SessionProvider } from 'next-auth/react';
import type { AppProps } from 'next/app';
import { Lora, Montserrat } from 'next/font/google';
import localFont from 'next/font/local';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FC, useEffect } from 'react';
import { Provider } from 'react-redux';
import { ToastContainer } from 'react-toastify';

import 'reflect-metadata';

import { IS_PRODUCTION_STAND } from '@/fsd/shared/configs/env';
import { wrapper } from '@/fsd/shared/redux/store';
import { presetsAlertSimple } from '@/uix/components/alerts/AlertSimple';
import { presetsBreadcrumbsSimple } from '@/uix/components/breadcrumbs/BreadcrumbsSimple';
import { presetsButton } from '@/uix/components/buttons';
import { presetsDropdownSimple } from '@/uix/components/controls/DropdownSimple';
import { presetsFormGalleryGrid } from '@/uix/components/controls/FormGalleryGrid';
import { presetsRadioButton } from '@/uix/components/controls/RadioButton';
import { presetsSimpleFileField } from '@/uix/components/inputs/SimpleFileField';
import { presetsSmartTextField } from '@/uix/components/inputs/SmartTextField';
import { presetsModalBasic } from '@/uix/components/modals/ModalBasic';
import { presetsTestimonialStep } from '@/uix/components/testimonials';
import {
  AlertCircleOutlineIcon,
  CheckIcon,
  CircleCheckFilledIcon,
  FileOutlineIcon
} from '@/uix/icons';
import { CheckOutlineIcon } from '@/uix/icons/CheckOutlineIcon';
import { ChevronRightOutlineIcon } from '@/uix/icons/ChevronRightOutlineIcon';

import 'dayjs/locale/ru';

import '@mantine/core/styles.css';
import 'react-toastify/dist/ReactToastify.css';

import '@/fsd/shared/assets/styles/globals.scss';
import { presetsDropdownPlate } from '@/uix/components/controls/DropdownPlate';

dayjs.locale('ru');

presetsButton.primarySolid = { className: 'uix-x-button-primary-solid' };
presetsButton.primarySolidLink = { className: 'uix-x-button-primary-solid', element: Link };
presetsButton.secondary = { className: 'uix-x-button-secondary' };
presetsButton.secondarySm = { className: 'uix-x-button-secondary uix-x-button-size-m' };
presetsButton.secondaryLink = { className: 'uix-x-button-secondary', element: Link };
presetsButton.secondarySmLink = {
  className: 'uix-x-button-secondary uix-x-button-size-m',
  element: Link
};
presetsButton.thirdly = { className: 'uix-x-button-thirdly' };
presetsButton.thirdlySm = { className: 'uix-x-button-thirdly uix-x-button-size-m' };
presetsButton.thirdlyLink = { className: 'uix-x-button-thirdly', element: Link };
presetsButton.cancel = { className: 'uix-x-button-cancel' };

presetsButton.primarySolidDisabled = {
  className: 'uix-x-button-primary-solid uix--disabled'
};
presetsButton.secondaryDisabled = {
  className: 'uix-x-button-secondary uix--disabled'
};
presetsButton.thirdlyDisabled = {
  className: 'uix-x-button-thirdly uix--disabled'
};

presetsTestimonialStep.bigSteps = {
  className: 'uix-x-component-testimonial-step',
  element: Link,
  iconActive: CircleCheckFilledIcon,
  title: 'НУЖНО СДЕЛАТЬ',
  titleActive: 'СДЕЛАНО'
};

presetsTestimonialStep.smallSteps = {
  className: 'uix-x-component-testimonial-step-small',
  element: Link,
  iconActive: CircleCheckFilledIcon
};

presetsSmartTextField.input = {
  className: 'uix-x-smart-text-field',
  errorIcon: AlertCircleOutlineIcon,
  successIcon: CheckIcon
};

presetsSmartTextField.inputSm = {
  className: 'uix-x-smart-text-field-sm'
};

presetsSmartTextField.textarea = {
  className: 'uix-x-smart-textarea-field',
  errorIcon: AlertCircleOutlineIcon,
  successIcon: CheckIcon
};

presetsSmartTextField.textareaMd = {
  ...presetsSmartTextField.textarea,
  className: 'uix-x-smart-textarea-field-md'
};

presetsSmartTextField.textareaSm = {
  ...presetsSmartTextField.textarea,
  className: 'uix-x-smart-textarea-field-sm'
};

presetsSimpleFileField.default = {
  className: 'uix-x-simple-file-field',
  classNameButton: 'uix-x-button-secondary',
  buttonText: 'ДОБАВИТЬ',
  errorIcon: AlertCircleOutlineIcon,
  fileIcon: FileOutlineIcon
};

presetsSimpleFileField.defaultImageMob = {
  className: 'uix-x-simple-file-field',
  classNameButton: 'uix-x-button-secondary',
  buttonText: '+',
  errorIcon: AlertCircleOutlineIcon,
  fileIcon: FileOutlineIcon,
  accept: 'image/png, image/jpeg'
};

presetsSimpleFileField.defaultImage = {
  ...presetsSimpleFileField.default,
  accept: 'image/png, image/jpeg'
};

presetsRadioButton.default = { className: 'uix-x-radio-button' };

presetsFormGalleryGrid.default = { className: 'uix-x-form-gallery-grid', hideIfEmpty: true };

presetsModalBasic.default = { className: 'uix-x-modal-basic', portalToSelector: '#__next > main' };

presetsDropdownSimple.default = {
  className: 'uix-x-dropdown-simple',
  iconCheckOption: CheckOutlineIcon,
  errorIcon: AlertCircleOutlineIcon
};

presetsDropdownPlate.default = {
  className: 'uix-x-dropdown-plate',
  iconCheckOption: CheckOutlineIcon,
  errorIcon: AlertCircleOutlineIcon
};

presetsAlertSimple.error = { className: 'uix-x-alert-simple', type: 'error' };

presetsBreadcrumbsSimple.default = {
  className: 'uix-x-breadcrumbs-simple',
  itemElement: Link,
  lastItemElement: 'span',
  separator: ChevronRightOutlineIcon,
  capitalizeFirstLetter: true
};

const primaryFont = localFont({
  variable: '--primaryFont',
  src: [
    {
      path: '../fsd/shared/assets/fonts/ProximaNova-Light.ttf',
      weight: '300',
      style: 'normal'
    },
    {
      path: '../fsd/shared/assets/fonts/ProximaNova-Regular.ttf',
      weight: '400',
      style: 'normal'
    },
    {
      path: '../fsd/shared/assets/fonts/proxima-nova-medium-pu.otf',
      weight: '500',
      style: 'normal'
    },
    {
      path: '../fsd/shared/assets/fonts/ProximaNova-Semibold.ttf',
      weight: '600',
      style: 'normal'
    }
  ]
});

const secondaryFont = Lora({
  variable: '--secondaryFont',
  weight: ['500', '600', '700'],
  display: 'block',
  subsets: ['latin']
});

const thirdlyFont = Montserrat({
  variable: '--thirdly-font',
  weight: ['400', '500', '600', '700'],
  display: 'block',
  subsets: ['latin']
});

const theme = createTheme({});

const App: FC<AppProps<{ session: Session }>> = ({ Component, ...rest }) => {
  const router = useRouter();
  const { session, ...pageProps } = rest.pageProps;
  const { store } = wrapper.useWrappedStore(rest);

  useEffect(() => {
    if (typeof window !== 'undefined' && IS_PRODUCTION_STAND) {
      const sendHit = () => {
        // @ts-expect-error
        window.ym(95673593, 'hit', location.href, {
          title: document.title
        });
      };

      if ('ym' in window) {
        sendHit();
      } else {
        const timer = setInterval(() => {
          if ('ym' in window) {
            sendHit();
            clearInterval(timer);
          }
        }, 100);
      }
    }
  }, [router.asPath]);

  return (
    <SessionProvider session={session}>
      <MantineProvider theme={theme}>
        <Provider store={store}>
          <Head>
            <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />

            <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />

            <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />

            <link rel="manifest" href="/site.webmanifest" />

            <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#5bbad5" />

            <meta name="msapplication-TileColor" content="#da532c" />

            <meta name="theme-color" content="#ffffff" />
          </Head>

          <main
            className={`${primaryFont.variable} ${secondaryFont.variable} ${thirdlyFont.variable}`}
          >
            {/* @ts-ignore */}
            <Component {...pageProps} />

            <ToastContainer />
          </main>
        </Provider>
      </MantineProvider>
    </SessionProvider>
  );
};

export default App;
