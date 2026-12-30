/**
 * Global Styles for the application
 * @author Andrew Jarombek
 * @since 6/28/2018
 */

/**
 * The site's fonts, loaded from an address.
 * @param url Where the fonts are: localhost while developing, asset.jarombek.com in production.
 */
const fontStyles = (url) => `
  @font-face {
    font-family: Sylexiad;
    font-weight: normal;
    src: url("${url}/SylexiadSansThin.ttf") format("truetype");
  }

  @font-face {
    font-family: Sylexiad-Bold;
    font-weight: bold;
    src: url("${url}/SylexiadSansThin-Bold.ttf") format("truetype");
  }

  @font-face {
    font-family: Dyslexie;
    font-weight: bold;
    src: url("${url}/dyslexie-bold.ttf") format("truetype");
  }

  @font-face {
    font-family: Fantasque-Bold;
    font-weight: bold;
    src: url("${url}/FantasqueSansMono-Bold.ttf") format("truetype");
  }

  @font-face {
    font-family: Longway;
    font-weight: bold;
    src: url("${url}/Longway-Regular.otf") format("opentype");
  }

  @font-face {
    font-family: ElegantIcons;
    font-weight: bold;
    src: url("${url}/ElegantIcons.eot?#iefix") format("opentype"),
        url("${url}/ElegantIcons.ttf") format("truetype"),
        url("${url}/ElegantIcons.woff") format("woff");
  }
`;

export default fontStyles;
