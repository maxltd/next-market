import Document, { Head, Html, Main, NextScript } from 'next/document';
import Script from 'next/script';
import { ColorSchemeScript } from '@mantine/core';

import { IS_PRODUCTION_STAND } from '@/fsd/shared/configs/env';

const scriptsHtml = {
  __html: `
  (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
  m[i].l=1*new Date();
  for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
  k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
  (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");

  ym(95673593, "init", {
       defer: true,
       clickmap:true,
       trackLinks:true,
       accurateTrackBounce:true,
       webvisor:true
  });`
};

const mcNoscript = {
  __html: `<div><img src="https://mc.yandex.ru/watch/95673593" style="position:absolute; left:-9999px;" alt="" /></div>`
};

class MyDocument extends Document {
  render() {
    return (
      <Html>
        <Head>
          {IS_PRODUCTION_STAND && (
            <Script id="ya" strategy="lazyOnload" dangerouslySetInnerHTML={scriptsHtml} />
          )}

          {IS_PRODUCTION_STAND && (
            <Script strategy="lazyOnload" src="//code.jivo.ru/widget/m2VQReX91U" />
          )}

          <ColorSchemeScript />
        </Head>

        <body className="lock">
          {IS_PRODUCTION_STAND && <noscript dangerouslySetInnerHTML={mcNoscript} />}

          <Main />

          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
