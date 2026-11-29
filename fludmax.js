/*!
 * Fluidity — мобильный интерфейс для Lampa по макетам из Figma (файл «lampac»).
 * https://github.com/werpenart/Fluidity
 */
(function () {
    'use strict';

    if (window.mobui_plugin_loaded) return;
    window.mobui_plugin_loaded = true;

    var VERSION = '0.3.7';
    var ICONS = {"bell-dot": "<svg width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><mask id=\"mobui-bell-cut\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"40\" height=\"40\"><rect width=\"40\" height=\"40\" fill=\"white\"/><circle cx=\"25\" cy=\"13\" r=\"5.5\" fill=\"black\"/></mask><g mask=\"url(#mobui-bell-cut)\"><path d=\"M18.5567 27.5C18.703 27.7533 18.9133 27.9637 19.1667 28.11C19.4201 28.2563 19.7075 28.3333 20 28.3333C20.2925 28.3333 20.5799 28.2563 20.8333 28.11C21.0867 27.9637 21.297 27.7533 21.4433 27.5\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M12.7183 22.7717C12.6095 22.891 12.5376 23.0394 12.5115 23.1988C12.4855 23.3582 12.5063 23.5217 12.5714 23.6695C12.6366 23.8173 12.7433 23.943 12.8785 24.0312C13.0138 24.1195 13.1718 24.1665 13.3333 24.1667H26.6667C26.8282 24.1667 26.9862 24.1199 27.1216 24.0318C27.2569 23.9437 27.3637 23.8181 27.4291 23.6704C27.4944 23.5227 27.5154 23.3592 27.4895 23.1998C27.4637 23.0404 27.392 22.892 27.2833 22.7725C26.175 21.63 25 20.4158 25 16.6667C25 15.3406 24.4732 14.0688 23.5355 13.1311C22.5979 12.1935 21.3261 11.6667 20 11.6667C18.6739 11.6667 17.4021 12.1935 16.4645 13.1311C15.5268 14.0688 15 15.3406 15 16.6667C15 20.4158 13.8242 21.63 12.7183 22.7717Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g><circle cx=\"25\" cy=\"13\" r=\"4\" fill=\"white\"/></g></svg>", "bell": "<svg width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><g><path d=\"M18.5567 27.5C18.703 27.7533 18.9133 27.9637 19.1667 28.11C19.4201 28.2563 19.7075 28.3333 20 28.3333C20.2925 28.3333 20.5799 28.2563 20.8333 28.11C21.0867 27.9637 21.297 27.7533 21.4433 27.5\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M12.7183 22.7717C12.6095 22.891 12.5376 23.0394 12.5115 23.1988C12.4855 23.3582 12.5063 23.5217 12.5714 23.6695C12.6366 23.8173 12.7433 23.943 12.8785 24.0312C13.0138 24.1195 13.1718 24.1665 13.3333 24.1667H26.6667C26.8282 24.1667 26.9862 24.1199 27.1216 24.0318C27.2569 23.9437 27.3637 23.8181 27.4291 23.6704C27.4944 23.5227 27.5154 23.3592 27.4895 23.1998C27.4637 23.0404 27.392 22.892 27.2833 22.7725C26.175 21.63 25 20.4158 25 16.6667C25 15.3406 24.4732 14.0688 23.5355 13.1311C22.5979 12.1935 21.3261 11.6667 20 11.6667C18.6739 11.6667 17.4021 12.1935 16.4645 13.1311C15.5268 14.0688 15 15.3406 15 16.6667C15 20.4158 13.8242 21.63 12.7183 22.7717Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></g></svg>", "bookmark-16": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M11.3333 2C11.687 2 12.0261 2.14048 12.2761 2.39052C12.5262 2.64057 12.6667 2.97971 12.6667 3.33333V13.3333C12.6666 13.4501 12.6359 13.5648 12.5777 13.6659C12.5194 13.7671 12.4355 13.8512 12.3346 13.9098C12.2336 13.9683 12.119 13.9994 12.0023 13.9998C11.8855 14.0002 11.7707 13.9699 11.6693 13.912L8.66133 12.1933C8.45991 12.0783 8.23196 12.0178 8 12.0178C7.76804 12.0178 7.54009 12.0783 7.33867 12.1933L4.33067 13.912C4.22929 13.9699 4.11449 14.0002 3.99775 13.9998C3.881 13.9994 3.76641 13.9683 3.66543 13.9098C3.56445 13.8512 3.48063 13.7671 3.42235 13.6659C3.36407 13.5648 3.33337 13.4501 3.33333 13.3333V3.33333C3.33333 2.97971 3.47381 2.64057 3.72386 2.39052C3.97391 2.14048 4.31304 2 4.66667 2H11.3333Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "checkbox-off": "<svg width=\"17.5\" height=\"17.5\" viewBox=\"0 0 17.5 17.5\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><rect x=\"0.75\" y=\"0.75\" width=\"16\" height=\"16\" rx=\"4\" stroke=\"white\" stroke-width=\"1.5\"/></g></svg>", "checkbox-on": "<svg width=\"17.5\" height=\"17.5\" viewBox=\"0 0 17.5 17.5\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><rect x=\"0.75\" y=\"0.75\" width=\"16\" height=\"16\" rx=\"4\" stroke=\"white\" stroke-width=\"1.5\"/><path d=\"M5.75 8.75L7.75 10.75L11.75 6.75\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "chevron-left": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M14.4 18L8.4 12L14.4 6\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "chevron-right": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M6 12L10 8L6 4\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "circle-check": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"12\" cy=\"12\" r=\"10\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"m9 12 2 2 4-4\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "clear": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M5.33301 5.33333L10.6663 10.6667\" stroke-width=\"1.33333\" stroke-linecap=\"round\" stroke=\"white\"/><path d=\"M10.667 5.33333L5.33366 10.6667\" stroke-width=\"1.33333\" stroke-linecap=\"round\" stroke=\"white\"/></g></svg>", "clock": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><circle cx=\"8\" cy=\"8\" r=\"7\" stroke-width=\"1.5\" stroke=\"white\" stroke-opacity=\"0.48\"/><path d=\"M8 5V8L9.5 9.5\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\" stroke-opacity=\"0.48\"/></g></svg>", "close": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M8 8L16 16\" stroke-width=\"2\" stroke-linecap=\"round\" stroke=\"white\"/><path d=\"M16 8L8 16\" stroke-width=\"2\" stroke-linecap=\"round\" stroke=\"white\"/></g></svg>", "divider-v": "<svg width=\"16\" height=\"1\" viewBox=\"0 0 16 1\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><line y1=\"0.5\" x2=\"16\" y2=\"0.5\" stroke=\"white\" stroke-opacity=\"0.16\"/></svg>", "drag-handle": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M3 3H13\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\" stroke-opacity=\"0.48\"/><path d=\"M3 8H13\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\" stroke-opacity=\"0.48\"/><path d=\"M3 13H13\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\" stroke-opacity=\"0.48\"/></g></svg>", "episode": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M2.73196 6.02061L1 8L2.73196 9.97939C5.52084 13.1667 10.4792 13.1667 13.268 9.97939L15 8L13.268 6.02061C10.4792 2.83332 5.52084 2.83332 2.73196 6.02061Z\" fill=\"white\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke=\"white\"/><circle cx=\"8\" cy=\"8\" r=\"2\" fill=\"#120605\"/></g></svg>", "eye": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M2.73196 6.02061L1 8L2.73196 9.97939C5.52084 13.1667 10.4792 13.1667 13.268 9.97939L15 8L13.268 6.02061C10.4792 2.83332 5.52084 2.83332 2.73196 6.02061Z\" fill=\"white\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke=\"white\"/><circle cx=\"8\" cy=\"8\" r=\"2\" fill=\"#292929\"/></g></svg>", "lock": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"3\" y=\"11\" width=\"18\" height=\"11\" rx=\"2\" stroke=\"white\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M7 11V7C7 4.23858 9.23858 2 12 2C14.7614 2 17 4.23858 17 7V11\" stroke=\"white\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "m-cartoons": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M15 10V9\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M7.084 14.302C7.39344 15.3665 8.04005 16.3019 8.92664 16.9675C9.81323 17.633 10.8919 17.9929 12.0005 17.9929C13.1091 17.9929 14.1878 17.633 15.0744 16.9675C15.9609 16.3019 16.6076 15.3665 16.917 14.302C16.9266 14.2662 16.9277 14.2286 16.9204 14.1923C16.913 14.156 16.8973 14.1218 16.8746 14.0926C16.8518 14.0633 16.8226 14.0397 16.7892 14.0237C16.7557 14.0076 16.7191 13.9995 16.682 14H7.32C7.28293 13.9995 7.24626 14.0076 7.21285 14.0237C7.17944 14.0397 7.1502 14.0633 7.12744 14.0926C7.10467 14.1218 7.08899 14.156 7.08163 14.1923C7.07427 14.2286 7.07442 14.2662 7.084 14.302Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M9 10V9\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-catalogue": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M7 2H17\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M5 6H19\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M5 10H19C20.1046 10 21 10.8954 21 12V20C21 21.1046 20.1046 22 19 22H5C3.89543 22 3 21.1046 3 20V12C3 10.8954 3.89543 10 5 10Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-console": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M10 9L7 12L10 15\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M14 15L17 12L14 9\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M5 3H19C20.1046 3 21 3.89543 21 5V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-edit": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M13 21H21\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M21.174 6.812C21.7027 6.28342 21.9998 5.56647 21.9999 4.81885C22 4.07124 21.7031 3.35421 21.1745 2.8255C20.6459 2.29679 19.929 1.99971 19.1814 1.99962C18.4337 1.99953 17.7167 2.29642 17.188 2.825L3.842 16.174C3.60982 16.4055 3.43811 16.6905 3.342 17.004L2.021 21.356C1.99516 21.4425 1.9932 21.5343 2.01535 21.6219C2.0375 21.7094 2.08292 21.7892 2.1468 21.853C2.21067 21.9168 2.29062 21.9621 2.37816 21.9841C2.4657 22.0061 2.55756 22.004 2.644 21.978L6.997 20.658C7.31017 20.5628 7.59517 20.3921 7.827 20.161L21.174 6.812Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-favorites": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M17 3C17.5304 3 18.0391 3.21071 18.4142 3.58579C18.7893 3.96086 19 4.46957 19 5V20C18.9999 20.1751 18.9539 20.3472 18.8665 20.4989C18.7791 20.6506 18.6533 20.7767 18.5019 20.8646C18.3504 20.9525 18.1785 20.9991 18.0034 20.9997C17.8283 21.0003 17.6561 20.9549 17.504 20.868L12.992 18.29C12.6899 18.1174 12.3479 18.0266 12 18.0266C11.6521 18.0266 11.3101 18.1174 11.008 18.29L6.496 20.868C6.34394 20.9549 6.17174 21.0003 5.99662 20.9997C5.8215 20.9991 5.64961 20.9525 5.49814 20.8646C5.34667 20.7767 5.22094 20.6506 5.13352 20.4989C5.0461 20.3472 5.00006 20.1751 5 20V5C5 4.46957 5.21071 3.96086 5.58579 3.58579C5.96086 3.21071 6.46957 3 7 3H17Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-filter": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M10 5H3\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M12 19H3\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M14 3V7\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M16 17V21\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M21 12H12\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M21 19H16\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M21 5H14\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M8 10V14\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M8 12H3\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-history": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M2 14V20C2 21.1046 2.89543 22 4 22H20C21.1046 22 22 21.1046 22 20V14H19.5C18.6716 14 18 14.6716 18 15.5C18 16.3284 17.3284 17 16.5 17H7.5C6.67157 17 6 16.3284 6 15.5C6 14.6716 5.32843 14 4.5 14H2Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M19 10V4C19 2.89543 18.1046 2 17 2H7C5.89543 2 5 2.89543 5 4L5 10\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M10 7H14\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M10 11H14\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-home": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M3 10C2.99993 9.70907 3.06333 9.42162 3.18579 9.15772C3.30824 8.89381 3.4868 8.6598 3.709 8.472L10.709 2.472C11.07 2.16691 11.5274 1.99952 12 1.99952C12.4726 1.99952 12.93 2.16691 13.291 2.472L20.291 8.472C20.5132 8.6598 20.6918 8.89381 20.8142 9.15772C20.9367 9.42162 21.0001 9.70907 21 10V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V10Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-info": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M12 16V12\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M12 8H12.01\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-movies": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M5 3H19C20.1046 3 21 3.89543 21 5V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M7 3V21\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M3 7.5H7\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M3 12H21\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M3 16.5H7\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M17 3V21\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M17 7.5H21\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M17 16.5H21\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-persons": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M18 21C18 19.4087 17.3679 17.8826 16.2426 16.7574C15.1174 15.6321 13.5913 15 12 15C10.4087 15 8.88258 15.6321 7.75736 16.7574C6.63214 17.8826 6 19.4087 6 21\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M16 11C16 13.2091 14.2091 15 12 15C9.79086 15 8 13.2091 8 11C8 8.79086 9.79086 7 12 7C14.2091 7 16 8.79086 16 11Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M5 3H19C20.1046 3 21 3.89543 21 5V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-schedule": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M16 2V5\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M17 15.5V17.2L18 17.825\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M21 8.936V5C21 4.46957 20.7893 3.96086 20.4142 3.58579C20.0391 3.21071 19.5304 3 19 3H5C4.46957 3 3.96086 3.21071 3.58579 3.58579C3.21071 3.96086 3 4.46957 3 5V19C3 19.5304 3.21071 20.0391 3.58579 20.4142C3.96086 20.7893 4.46957 21 5 21H8.935\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M3 9H12.873\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M8 2V5\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M22 17C22 19.7614 19.7614 22 17 22C14.2386 22 12 19.7614 12 17C12 14.2386 14.2386 12 17 12C19.7614 12 22 14.2386 22 17Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-series": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M15.033 9.44C15.1312 9.49683 15.2127 9.57849 15.2694 9.67678C15.3261 9.77507 15.3559 9.88654 15.3559 10C15.3559 10.1135 15.3261 10.2249 15.2694 10.3232C15.2127 10.4215 15.1312 10.5032 15.033 10.56L10.968 12.912C10.8698 12.9688 10.7584 12.9987 10.645 12.9987C10.5316 12.9987 10.4202 12.9688 10.322 12.912C10.2238 12.8552 10.1424 12.7735 10.0858 12.6752C10.0293 12.5769 9.9997 12.4654 10 12.352V7.648C9.9998 7.53473 10.0294 7.42341 10.0859 7.32523C10.1424 7.22705 10.2237 7.14548 10.3218 7.08871C10.4198 7.03195 10.531 7.002 10.6443 7.00187C10.7576 7.00175 10.8689 7.03145 10.967 7.088L15.033 9.44Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M7 21H17\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M4 3H20C21.1046 3 22 3.89543 22 5V15C22 16.1046 21.1046 17 20 17H4C2.89543 17 2 16.1046 2 15V5C2 3.89543 2.89543 3 4 3Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-settings": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M21 16V8C20.9996 7.64927 20.9071 7.30481 20.7315 7.00116C20.556 6.69752 20.3037 6.44536 20 6.27L13 2.27C12.696 2.09446 12.3511 2.00205 12 2.00205C11.6489 2.00205 11.304 2.09446 11 2.27L4 6.27C3.69626 6.44536 3.44398 6.69752 3.26846 7.00116C3.09294 7.30481 3.00036 7.64927 3 8V16C3.00036 16.3507 3.09294 16.6952 3.26846 16.9988C3.44398 17.3025 3.69626 17.5546 4 17.73L11 21.73C11.304 21.9055 11.6489 21.998 12 21.998C12.3511 21.998 12.696 21.9055 13 21.73L20 17.73C20.3037 17.5546 20.556 17.3025 20.7315 16.9988C20.9071 16.6952 20.9996 16.3507 21 16Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M16 12C16 14.2091 14.2091 16 12 16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8C14.2091 8 16 9.79086 16 12Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-subscriptions": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M7 2H17\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M5 6H19\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M5 10H19C20.1046 10 21 10.8954 21 12V20C21 21.1046 20.1046 22 19 22H5C3.89543 22 3 21.1046 3 20V12C3 10.8954 3.89543 10 5 10Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M12.0049 14V18\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M14.0049 16L10.0049 16\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-torrents": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M12 15L16 19\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M2.352 10.648C2.12606 10.874 1.99913 11.1804 1.99913 11.5C1.99913 11.8196 2.12606 12.126 2.352 12.352L4.648 14.648C4.87398 14.8739 5.18045 15.0009 5.5 15.0009C5.81955 15.0009 6.12602 14.8739 6.352 14.648L12.381 8.619C12.578 8.42202 12.8118 8.26576 13.0692 8.15916C13.3266 8.05255 13.6024 7.99768 13.881 7.99768C14.1596 7.99768 14.4354 8.05255 14.6928 8.15916C14.9502 8.26576 15.184 8.42202 15.381 8.619C15.578 8.81598 15.7342 9.04984 15.8408 9.30721C15.9475 9.56458 16.0023 9.84042 16.0023 10.119C16.0023 10.3976 15.9475 10.6734 15.8408 10.9308C15.7342 11.1882 15.578 11.422 15.381 11.619L9.352 17.648C9.12606 17.874 8.99913 18.1804 8.99913 18.5C8.99913 18.8196 9.12606 19.126 9.352 19.352L11.648 21.648C11.874 21.8739 12.1804 22.0009 12.5 22.0009C12.8196 22.0009 13.126 21.8739 13.352 21.648L19.717 15.281C21.1756 13.8222 21.9949 11.8437 21.9947 9.78079C21.9945 7.71789 21.1748 5.73956 19.716 4.281C18.9937 3.5588 18.1362 2.98594 17.1924 2.59513C16.2487 2.20433 15.2372 2.00323 14.2158 2.00333C12.1529 2.00351 10.1746 2.82318 8.716 4.282L2.352 10.648Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M5 8L9 12\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "maximize": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7\" stroke=\"white\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "menu": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M3 4H17\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M3 10H11\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M3 16H17\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "mic": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M10 15.8333V18.3333\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M15.8337 8.33333V9.99999C15.8337 11.5471 15.2191 13.0308 14.1251 14.1248C13.0312 15.2187 11.5474 15.8333 10.0003 15.8333C8.45323 15.8333 6.9695 15.2187 5.87554 14.1248C4.78157 13.0308 4.16699 11.5471 4.16699 9.99999V8.33333\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M10 1.66667C11.3807 1.66667 12.5 2.78595 12.5 4.16667V10C12.5 11.3807 11.3807 12.5 10 12.5C8.61929 12.5 7.5 11.3807 7.5 10V4.16667C7.5 2.78595 8.61929 1.66667 10 1.66667Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "o-grid": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\" stroke=\"white\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\" stroke=\"white\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\" stroke=\"white\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\" stroke=\"white\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "o-list": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M3.33333 2.5H7.5C7.96024 2.5 8.33333 2.8731 8.33333 3.33333V7.5C8.33333 7.96024 7.96024 8.33333 7.5 8.33333H3.33333C2.8731 8.33333 2.5 7.96024 2.5 7.5V3.33333C2.5 2.8731 2.8731 2.5 3.33333 2.5Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M3.33333 11.6667H7.5C7.96024 11.6667 8.33333 12.0398 8.33333 12.5V16.6667C8.33333 17.1269 7.96024 17.5 7.5 17.5H3.33333C2.8731 17.5 2.5 17.1269 2.5 16.6667V12.5C2.5 12.0398 2.8731 11.6667 3.33333 11.6667Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M11.6667 3.33333H17.5\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M11.6667 7.5H17.5\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M11.6667 12.5H17.5\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M11.6667 16.6667H17.5\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "o-sort": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M17.4997 13.3333L14.1663 16.6666L10.833 13.3333\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M14.167 16.6666V3.33331\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M2.5 6.66667L5.83333 3.33333L9.16667 6.66667\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M5.83301 3.33331V16.6666\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "pause": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M11.6 3H10.4C10.1791 3 10 3.24873 10 3.55556V12.4444C10 12.7513 10.1791 13 10.4 13H11.6C11.8209 13 12 12.7513 12 12.4444V3.55556C12 3.24873 11.8209 3 11.6 3Z\" fill=\"white\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M5.6 3H4.4C4.17909 3 4 3.24873 4 3.55556V12.4444C4 12.7513 4.17909 13 4.4 13H5.6C5.82091 13 6 12.7513 6 12.4444V3.55556C6 3.24873 5.82091 3 5.6 3Z\" fill=\"white\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "play-16": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M4.5 3.2C4.5 2.64 5.1 2.3 5.58 2.59L12.6 7.39C13.03 7.68 13.03 8.32 12.6 8.61L5.58 13.41C5.1 13.7 4.5 13.36 4.5 12.8V3.2Z\" fill=\"white\" stroke=\"white\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "play": "<svg width=\"8.79844\" height=\"11.685\" viewBox=\"0 0 8.79844 11.685\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M0 2.00375C0 0.326742 1.93986 -0.605604 3.24939 0.442017L8.04783 4.28077C9.04864 5.08142 9.04864 6.60359 8.04783 7.40424L3.24939 11.243C1.93986 12.2906 0 11.3583 0 9.68126V2.00375Z\" fill=\"#292929\"/></svg>", "plus": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M3 8H13\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M8 3V13\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-cache": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M15.2 3C15.7275 3.00751 16.2307 3.22317 16.6 3.6L20.4 7.4C20.7768 7.76926 20.9925 8.27246 21 8.8V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H15.2Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M17 21V14C17 13.7348 16.8946 13.4804 16.7071 13.2929C16.5196 13.1054 16.2652 13 16 13H8C7.73478 13 7.48043 13.1054 7.29289 13.2929C7.10536 13.4804 7 13.7348 7 14V21\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M7 3V7C7 7.26522 7.10536 7.51957 7.29289 7.70711C7.48043 7.89464 7.73478 8 8 8H15\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-channels": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><rect x=\"2\" y=\"8\" width=\"20\" height=\"8\" rx=\"2\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M6 3H18\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M6 21H18\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-chevron": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M9 18L15 12L9 6\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-extensions": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M5 3H19C20.1046 3 21 3.89543 21 5V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M8 12H16\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M12 8V16\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-fluidity": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(11.2 12) scale(0.9) translate(-12 -12)\"><path d=\"M7.40283 2.60681C9.81678 1.17737 11.3147 3.55324 13.2388 6.68494C15.413 10.2237 18.5033 9.85649 18.5034 12.2279C18.4788 13.6827 16.7826 14.0951 15.5728 14.1869C14.6681 14.2556 14.1337 14.5762 13.6626 15.0111C12.6391 15.9561 12.7393 17.6643 12.9497 18.5062C13.0199 18.7206 13.1407 19.2718 13.0659 19.7582C12.9255 21.1889 11.9183 21.9602 11.1118 21.7787C10.0336 21.5357 10.0426 20.7209 9.09424 19.4164C6.74412 16.1835 5.91089 17.0844 5.54346 15.8295C5.21301 14.7006 6.23932 13.9482 7.21533 12.6517C8.30392 11.2057 8.54288 9.13343 7.36182 7.28845C5.66743 4.64174 6.54938 3.11225 7.40283 2.60681Z\" stroke=\"white\" stroke-width=\"1.667\" stroke-linejoin=\"round\"/></g><circle cx=\"16.4\" cy=\"20\" r=\"1.5\" fill=\"white\"/></svg>", "s-interface": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M4 3H9C9.55228 3 10 3.44772 10 4V11C10 11.5523 9.55228 12 9 12H4C3.44772 12 3 11.5523 3 11V4C3 3.44772 3.44772 3 4 3Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M15 3H20C20.5523 3 21 3.44772 21 4V7C21 7.55228 20.5523 8 20 8H15C14.4477 8 14 7.55228 14 7V4C14 3.44772 14.4477 3 15 3Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M15 12H20C20.5523 12 21 12.4477 21 13V20C21 20.5523 20.5523 21 20 21H15C14.4477 21 14 20.5523 14 20V13C14 12.4477 14.4477 12 15 12Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M4 16H9C9.55228 16 10 16.4477 10 17V20C10 20.5523 9.55228 21 9 21H4C3.44772 21 3 20.5523 3 20V17C3 16.4477 3.44772 16 4 16Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-novaplus": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M11.017 2.814C11.0598 2.5846 11.1816 2.37742 11.3611 2.22832C11.5406 2.07922 11.7666 1.99761 12 1.99761C12.2334 1.99761 12.4594 2.07922 12.6389 2.22832C12.8184 2.37742 12.9402 2.5846 12.983 2.814L14.034 8.372C14.1086 8.76715 14.3007 9.13062 14.585 9.41497C14.8694 9.69932 15.2329 9.89135 15.628 9.966L21.186 11.017C21.4154 11.0598 21.6226 11.1816 21.7717 11.3611C21.9208 11.5406 22.0024 11.7666 22.0024 12C22.0024 12.2334 21.9208 12.4594 21.7717 12.6389C21.6226 12.8184 21.4154 12.9402 21.186 12.983L15.628 14.034C15.2329 14.1086 14.8694 14.3007 14.585 14.585C14.3007 14.8694 14.1086 15.2329 14.034 15.628L12.983 21.186C12.9402 21.4154 12.8184 21.6226 12.6389 21.7717C12.4594 21.9208 12.2334 22.0024 12 22.0024C11.7666 22.0024 11.5406 21.9208 11.3611 21.7717C11.1816 21.6226 11.0598 21.4154 11.017 21.186L9.966 15.628C9.89135 15.2329 9.69932 14.8694 9.41497 14.585C9.13062 14.3007 8.76715 14.1086 8.372 14.034L2.814 12.983C2.5846 12.9402 2.37742 12.8184 2.22832 12.6389C2.07922 12.4594 1.99761 12.2334 1.99761 12C1.99761 11.7666 2.07922 11.5406 2.22832 11.3611C2.37742 11.1816 2.5846 11.0598 2.814 11.017L8.372 9.966C8.76715 9.89135 9.13062 9.69932 9.41497 9.41497C9.69932 9.13062 9.89135 8.76715 9.966 8.372L11.017 2.814Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M20 2V6\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M22 4H18\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M6 20C6 21.1046 5.10457 22 4 22C2.89543 22 2 21.1046 2 20C2 18.8954 2.89543 18 4 18C5.10457 18 6 18.8954 6 20Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-other": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M12 13C12.5523 13 13 12.5523 13 12C13 11.4477 12.5523 11 12 11C11.4477 11 11 11.4477 11 12C11 12.5523 11.4477 13 12 13Z\" fill=\"white\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M19 13C19.5523 13 20 12.5523 20 12C20 11.4477 19.5523 11 19 11C18.4477 11 18 11.4477 18 12C18 12.5523 18.4477 13 19 13Z\" fill=\"white\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M5 13C5.55228 13 6 12.5523 6 12C6 11.4477 5.55228 11 5 11C4.44772 11 4 11.4477 4 12C4 12.5523 4.44772 13 5 13Z\" fill=\"white\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-parental": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M20 13C20 18 16.5 20.5 12.34 21.95C12.1222 22.0238 11.8855 22.0203 11.67 21.94C7.5 20.5 4 18 4 13V6C4 5.73478 4.10536 5.48043 4.29289 5.29289C4.48043 5.10536 4.73478 5 5 5C7 5 9.5 3.8 11.24 2.28C11.4519 2.099 11.7214 1.99955 12 1.99955C12.2786 1.99955 12.5481 2.099 12.76 2.28C14.51 3.81 17 5 19 5C19.2652 5 19.5196 5.10536 19.7071 5.29289C19.8946 5.48043 20 5.73478 20 6V13Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M9 12L11 14L15 10\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-parser": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M21 5H3\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M10 12H3\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M10 19H3\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M20 15C20 16.6569 18.6569 18 17 18C15.3431 18 14 16.6569 14 15C14 13.3431 15.3431 12 17 12C18.6569 12 20 13.3431 20 15Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M21.0001 19L19.1001 17.1\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-player": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M10 9.75226C9.99962 9.61916 10.033 9.48835 10.0966 9.37326C10.1603 9.25817 10.252 9.16295 10.3622 9.09737C10.4725 9.03178 10.5974 8.9982 10.7241 9.00007C10.8508 9.00195 10.9748 9.0392 11.0833 9.10801L14.6515 11.3558C14.7577 11.4223 14.8457 11.5166 14.9068 11.6295C14.9679 11.7425 15 11.8701 15 12C15 12.1299 14.9679 12.2575 14.9068 12.3705C14.8457 12.4834 14.7577 12.5777 14.6515 12.6442L11.0833 14.892C10.9747 14.9608 10.8507 14.9981 10.7239 14.9999C10.5972 15.0018 10.4722 14.9681 10.3619 14.9024C10.2516 14.8368 10.16 14.7414 10.0964 14.6263C10.0328 14.5111 9.9995 14.3802 10 14.247V9.75226Z\" fill=\"white\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-plugins": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M12 22V17\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M15 8V2\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M17 8C17.2652 8 17.5196 8.10536 17.7071 8.29289C17.8946 8.48043 18 8.73478 18 9V13C18 14.0609 17.5786 15.0783 16.8284 15.8284C16.0783 16.5786 15.0609 17 14 17H10C8.93913 17 7.92172 16.5786 7.17157 15.8284C6.42143 15.0783 6 14.0609 6 13V9C6 8.73478 6.10536 8.48043 6.29289 8.29289C6.48043 8.10536 6.73478 8 7 8H17Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M9 8V2\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-remote": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M10.852 19.772L10.469 20.696\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M13.148 14.228L13.531 13.305\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M13.148 19.772C13.512 19.6212 13.8428 19.4003 14.1214 19.1217C14.4 18.8431 14.6211 18.5123 14.7719 18.1483C14.9227 17.7843 15.0003 17.3942 15.0003 17.0002C15.0003 16.6062 14.9228 16.216 14.772 15.852C14.6212 15.488 14.4003 15.1572 14.1217 14.8786C13.8431 14.6 13.5123 14.3789 13.1483 14.2281C12.7843 14.0773 12.3942 13.9997 12.0002 13.9997C11.6062 13.9997 11.216 14.0772 10.852 14.228L10.469 13.305\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M13.53 20.696L13.148 19.772C12.4128 20.0765 11.5868 20.0764 10.8517 19.7719C10.1165 19.4673 9.53247 18.8832 9.228 18.148C8.92353 17.4128 8.92358 16.5868 9.22814 15.8517C9.5327 15.1165 10.1168 14.5325 10.852 14.228\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M14.772 15.852L15.695 15.469\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M14.772 18.148L15.695 18.531\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M4.2 15.1C3.51691 14.456 2.97033 13.6813 2.59278 12.8218C2.21522 11.9623 2.0144 11.0356 2.00227 10.0969C1.99014 9.15826 2.16694 8.22672 2.52216 7.35776C2.87738 6.48879 3.40376 5.70016 4.06998 5.03877C4.7362 4.37738 5.52865 3.85676 6.40017 3.50787C7.2717 3.15898 8.2045 2.98896 9.14307 3.00792C10.0816 3.02688 11.0068 3.23444 11.8635 3.61824C12.7203 4.00204 13.491 4.55425 14.13 5.242C14.8612 6.02802 15.4018 6.97167 15.71 8H17.5C18.4539 8.01286 19.379 8.32852 20.1418 8.90141C20.9046 9.4743 21.4655 10.2748 21.7437 11.1873C22.0219 12.0998 22.003 13.0771 21.6895 13.9781C21.3761 14.8791 20.7845 15.6572 20 16.2\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M9.228 15.852L8.305 15.469\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M9.228 18.148L8.305 18.531\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-sync": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M3 12C3 9.61305 3.94821 7.32387 5.63604 5.63604C7.32387 3.94821 9.61305 3 12 3C14.516 3.00947 16.931 3.99122 18.74 5.74L21 8\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M21 3V8H16\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M21 12C21 14.3869 20.0518 16.6761 18.364 18.364C16.6761 20.0518 14.3869 21 12 21C9.48395 20.9905 7.06897 20.0088 5.26 18.26L3 16\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M8 16H3V21\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-tmdb": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"2.75\" y=\"2.75\" width=\"18.5\" height=\"18.5\" rx=\"3.25\" stroke=\"white\" stroke-width=\"1.5\"/><text x=\"12\" y=\"11\" text-anchor=\"middle\" fill=\"white\" font-family=\"Quicksand, Inter, sans-serif\" font-weight=\"700\" font-size=\"7\" letter-spacing=\"0.77\">TM</text><text x=\"12\" y=\"17.5\" text-anchor=\"middle\" fill=\"white\" font-family=\"Quicksand, Inter, sans-serif\" font-weight=\"700\" font-size=\"7\" letter-spacing=\"0.77\">DB</text></svg>", "s-torrserver": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M4 2H20C21.1046 2 22 2.89543 22 4V8C22 9.10457 21.1046 10 20 10H4C2.89543 10 2 9.10457 2 8V4C2 2.89543 2.89543 2 4 2Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M4 14H20C21.1046 14 22 14.8954 22 16V20C22 21.1046 21.1046 22 20 22H4C2.89543 22 2 21.1046 2 20V16C2 14.8954 2.89543 14 4 14Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M6 6H6.01\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M6 18H6.01\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-uafresh": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M4 22V4C4 3.84475 4.03614 3.69164 4.10557 3.55279C4.175 3.41393 4.2758 3.29315 4.4 3.2C5.43858 2.42107 6.70178 2 8 2C11 2 13 4 15.333 4C16.6663 4 17.6887 3.73333 18.4 3.2C18.5486 3.08857 18.7252 3.02072 18.9102 3.00404C19.0952 2.98736 19.2811 3.02252 19.4472 3.10557C19.6133 3.18863 19.753 3.31629 19.8507 3.47427C19.9483 3.63224 20 3.81429 20 4V14C20 14.1552 19.9639 14.3084 19.8944 14.4472C19.825 14.5861 19.7242 14.7069 19.6 14.8C18.5614 15.5789 17.2982 16 16 16C13 16 11 14 8 14C6.52412 14 5.10002 14.544 4 15.528\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "search-20": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M17.5 17.5L13.8833 13.8833M15.8333 9.16667C15.8333 12.8486 12.8486 15.8333 9.16667 15.8333C5.48477 15.8333 2.5 12.8486 2.5 9.16667C2.5 5.48477 5.48477 2.5 9.16667 2.5C12.8486 2.5 15.8333 5.48477 15.8333 9.16667Z\" stroke-width=\"1.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "star-12": "<svg width=\"10.2648\" height=\"9.81143\" viewBox=\"0 0 10.2648 9.81143\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M4.68404 0.278717C4.86744 -0.0929054 5.39737 -0.0929061 5.58077 0.278717L6.77942 2.70745C6.85226 2.85502 6.99304 2.95731 7.15589 2.98097L9.83616 3.37044C10.2463 3.43003 10.41 3.93402 10.1133 4.22328L8.17381 6.11379C8.05597 6.22866 8.00219 6.39416 8.03001 6.55636L8.48785 9.22579C8.55791 9.63425 8.12919 9.94573 7.76238 9.75288L5.36508 8.49255C5.21941 8.41597 5.0454 8.41597 4.89973 8.49255L2.50243 9.75288C2.13562 9.94573 1.7069 9.63425 1.77695 9.2258L2.2348 6.55636C2.26262 6.39416 2.20884 6.22866 2.091 6.11379L0.151541 4.22329C-0.145218 3.93402 0.0185367 3.43003 0.428647 3.37044L3.10891 2.98097C3.27177 2.95731 3.41255 2.85502 3.48538 2.70745L4.68404 0.278717Z\" fill=\"white\"/></svg>", "star-16": "<svg width=\"12.9212\" height=\"12.3868\" viewBox=\"0 0 12.9212 12.3868\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M5.56385 0.557434C5.93066 -0.185812 6.99051 -0.185811 7.35732 0.557435L8.57906 3.03294C8.72472 3.32808 9.00628 3.53265 9.33199 3.57998L12.0639 3.97695C12.8841 4.09613 13.2116 5.1041 12.6181 5.68264L10.6413 7.60955C10.4056 7.83929 10.298 8.17029 10.3537 8.49468L10.8203 11.2155C10.9605 12.0324 10.103 12.6554 9.36939 12.2697L6.92593 10.9851C6.6346 10.8319 6.28657 10.8319 5.99524 10.9851L3.55177 12.2697C2.81815 12.6554 1.96071 12.0324 2.10083 11.2155L2.56749 8.49468C2.62312 8.17029 2.51558 7.83929 2.27989 7.60955L0.303081 5.68264C-0.290436 5.1041 0.0370749 4.09613 0.857295 3.97695L3.58918 3.57998C3.91489 3.53265 4.19645 3.32808 4.34211 3.03294L5.56385 0.557434Z\" fill=\"white\"/></svg>", "tab-bookmark": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M14.1667 2.5C14.6087 2.5 15.0326 2.67559 15.3452 2.98816C15.6577 3.30072 15.8333 3.72464 15.8333 4.16667V16.6667C15.8333 16.8126 15.7949 16.956 15.7221 17.0824C15.6492 17.2089 15.5444 17.314 15.4182 17.3872C15.292 17.4604 15.1487 17.4992 15.0028 17.4997C14.8569 17.5002 14.7134 17.4624 14.5867 17.39L10.8267 15.2417C10.5749 15.0978 10.29 15.0222 10 15.0222C9.71005 15.0222 9.42511 15.0978 9.17333 15.2417L5.41333 17.39C5.28662 17.4624 5.14312 17.5002 4.99718 17.4997C4.85125 17.4992 4.70801 17.4604 4.58179 17.3872C4.45556 17.314 4.35078 17.2089 4.27793 17.0824C4.20508 16.956 4.16671 16.8126 4.16667 16.6667V4.16667C4.16667 3.72464 4.34226 3.30072 4.65482 2.98816C4.96738 2.67559 5.39131 2.5 5.83333 2.5H14.1667Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "tab-home": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M2.5 8.33333C2.49994 8.09089 2.55278 7.85135 2.65482 7.63143C2.75687 7.41151 2.90566 7.2165 3.09083 7.06L8.92417 2.06C9.22499 1.80576 9.60613 1.66627 10 1.66627C10.3939 1.66627 10.775 1.80576 11.0758 2.06L16.9092 7.06C17.0943 7.2165 17.2431 7.41151 17.3452 7.63143C17.4472 7.85135 17.5001 8.09089 17.5 8.33333V15.8333C17.5 16.2754 17.3244 16.6993 17.0118 17.0118C16.6993 17.3244 16.2754 17.5 15.8333 17.5H4.16667C3.72464 17.5 3.30072 17.3244 2.98816 17.0118C2.67559 16.6993 2.5 16.2754 2.5 15.8333V8.33333Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "tab-search": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M17.5 17.5L13.8833 13.8833M15.8333 9.16667C15.8333 12.8486 12.8486 15.8333 9.16667 15.8333C5.48477 15.8333 2.5 12.8486 2.5 9.16667C2.5 5.48477 5.48477 2.5 9.16667 2.5C12.8486 2.5 15.8333 5.48477 15.8333 9.16667Z\" stroke-width=\"1.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "tab-settings": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M17.5 13.3333V6.66667C17.4997 6.3744 17.4225 6.08734 17.2763 5.8343C17.13 5.58126 16.9198 5.37114 16.6667 5.225L10.8333 1.89167C10.58 1.74539 10.2926 1.66838 10 1.66838C9.70744 1.66838 9.42003 1.74539 9.16667 1.89167L3.33333 5.225C3.08022 5.37114 2.86998 5.58126 2.72372 5.8343C2.57745 6.08734 2.5003 6.3744 2.5 6.66667V13.3333C2.5003 13.6256 2.57745 13.9127 2.72372 14.1657C2.86998 14.4187 3.08022 14.6289 3.33333 14.775L9.16667 18.1083C9.42003 18.2546 9.70744 18.3316 10 18.3316C10.2926 18.3316 10.58 18.2546 10.8333 18.1083L16.6667 14.775C16.9198 14.6289 17.13 14.4187 17.2763 14.1657C17.4225 13.9127 17.4997 13.6256 17.5 13.3333Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M13.3333 10C13.3333 11.8409 11.8409 13.3333 10 13.3333C8.15905 13.3333 6.66667 11.8409 6.66667 10C6.66667 8.15905 8.15905 6.66667 10 6.66667C11.8409 6.66667 13.3333 8.15905 13.3333 10Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "volume-2": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\" stroke=\"white\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M16 9a5 5 0 0 1 0 6M19.364 18.364a9 9 0 0 0 0-12.728\" stroke=\"white\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "volume-x": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\" stroke=\"white\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M22 9l-6 6M16 9l6 6\" stroke=\"white\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>"};
    var CSS = "html{overflow: hidden;height: 100%;}body.mobui{--mu-glass: rgba(41,41,41,0.32);--mu-glass-border: rgba(255,255,255,0.08);--mu-text-2: rgba(255,255,255,0.64);--mu-text-3: rgba(255,255,255,0.48);--mu-dark: #292929;--mu-bg: #33130e;--mu-safe-top: env(safe-area-inset-top,0px);--mu-safe-bottom: env(safe-area-inset-bottom,0px);--mu-head: 64px;--mu-sans: 'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;--mu-mono: 'Roboto Mono',ui-monospace,SFMono-Regular,Menlo,monospace;background: #120705 !important;font-family: var(--mu-sans);}body.mobui svg{display: block;}.mobui-bg{position: fixed;inset: 0;z-index: 0;pointer-events: none;background: var(--mu-bg);overflow: hidden;transition: background-color 0.6s;}.mobui-bg__img{position: absolute;left: 0;top: 0;width: 100%;height: 100vh;display: block;opacity: 0;transition: opacity 0.6s;will-change: transform;}.mobui-bg__img.ready{opacity: 1;}.mobui-bg__overlay{position: absolute;inset: 0;background: rgba(0,0,0,0.64);}body.mobui .background,body.mobui .navigation-bar,body.mobui .head__body{display: none !important;}body.mobui .wrap{position: relative;z-index: 1;}body.mobui .scroll--mask{-webkit-mask-image: none !important;mask-image: none !important;}.mobui-badge{display: inline-flex;align-items: center;padding: 3px 8px;border-radius: 8px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);font: 500 10px/12px var(--mu-mono);color: #fff;text-transform: uppercase;white-space: nowrap;}.mobui-badge--big{padding: 7px 12px;border-radius: 12px;font-size: 14px;line-height: 16px;}.mobui-rating{display: inline-flex;align-items: center;gap: 4px;padding: 3px 8px;border-radius: 8px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);font: 500 12px/14px var(--mu-mono);color: #fff;white-space: nowrap;}.mobui-rating svg{width: 12px;height: 12px;}.mobui-rating--big{padding: 7px 12px;border-radius: 12px;font-size: 14px;line-height: 16px;}.mobui-rating--big svg{width: 16px;height: 16px;}.mobui-sep{display: inline-block;flex-shrink: 0;width: 4px;height: 4px;border-radius: 2px;background: rgba(255,255,255,0.24);}.mobui-divider{flex-shrink: 0;height: 1px;background: rgba(255,255,255,0.08);}.mobui-btn{display: inline-flex;align-items: center;justify-content: center;gap: 12px;padding: 12px 24px;border-radius: 48px;font: 700 14px/16px var(--mu-mono);text-transform: uppercase;white-space: nowrap;cursor: pointer;-webkit-tap-highlight-color: transparent;}.mobui-btn--white{background: #fff;color: var(--mu-dark);}.mobui-btn--ghost{background: transparent;color: #fff;}.mobui-avatar{flex-shrink: 0;width: 40px;height: 40px;box-sizing: border-box;border-radius: 999px;border: 1px solid rgba(255,255,255,0.16);background: #404979;display: flex;align-items: center;justify-content: center;font: 400 20px/24px var(--mu-mono);color: #fff;}.mobui-chevron svg{width: 16px;height: 16px;}body.mobui .head{background: transparent !important;padding-top: var(--mu-safe-top);}.mobui-head{height: var(--mu-head);box-sizing: border-box;padding: 8px 12px;display: flex;align-items: center;justify-content: space-between;}.mobui-head__leading{display: flex;align-items: center;gap: 16px;min-width: 0;}.mobui-head__menu{flex-shrink: 0;width: 48px;height: 48px;border-radius: 999px;display: flex;align-items: center;justify-content: center;cursor: pointer;}.mobui-head__menu svg{width: 20px;height: 20px;}.mobui-head__titles{display: flex;flex-direction: column;gap: 4px;min-width: 0;}.mobui-head__sub{display: none;font: 600 12px/14px var(--mu-mono);color: var(--mu-text-3);white-space: nowrap;overflow: hidden;text-overflow: ellipsis;}.mobui-head--sub .mobui-head__sub{display: block;}.mobui-head__title{font: 400 24px/32px var(--mu-sans);color: #fff;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;}.mobui-head__actions{display: flex;align-items: center;gap: 16px;flex-shrink: 0;}.mobui-head__bell{width: 40px;height: 40px;cursor: pointer;}.mobui-head__bell svg{width: 40px;height: 40px;}.mobui-head__bell:not(.has-new) circle{display: none;}.mobui-head__avatar{cursor: pointer;font-family: var(--mu-sans);font-weight: 500;line-height: 20px;}body.mobui .wrap__content{padding-top: calc(var(--mu-head) + var(--mu-safe-top)) !important;}body.mobui .activity__body>div>.scroll>.scroll__content{padding-top: 11px;padding-bottom: calc(112px + var(--mu-safe-bottom));}body.mobui .items-line{padding-bottom: 40px;}body.mobui .items-line__head{padding: 0 24px;margin-bottom: 16px;display: flex;align-items: center;justify-content: space-between;min-height: 32px;}body.mobui .items-line__title{font: 500 20px/24px var(--mu-sans) !important;color: #fff;opacity: 1 !important;}body.mobui .items-line__title .full-person{display: block !important;width: auto !important;margin: 0 !important;padding: 0 !important;background: none !important;box-shadow: none !important;}body.mobui .items-line__title .full-person__photo{display: none !important;}body.mobui .items-line__title .full-person__body{padding: 0 !important;margin: 0 !important;}body.mobui .items-line__title .full-person__name{font: 500 20px/24px var(--mu-sans) !important;color: #fff !important;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;padding: 0 !important;margin: 0 !important;}body.mobui .items-line__title{min-width: 0;flex: 1;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;}body.mobui .items-line__more{flex-shrink: 0;margin-left: 16px;}body.mobui .items-line .card-more{display: none !important;}body.mobui .items-line__more{display: flex;align-items: center;gap: 4px;padding: 7px 5px 7px 12px;border-radius: 8px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);font: 400 14px/16px var(--mu-mono);color: #fff;height: auto;}body.mobui .items-line__more.focus,body.mobui .items-line__more.hover{background: rgba(255,255,255,0.16);color: #fff;}body.mobui .items-line .scroll{padding: 0;}body.mobui .items-line .scroll__content{padding: 0;}body.mobui .items-line .scroll__body{display: flex;gap: 16px;padding: 0 32px 0 24px;width: max-content;}body.mobui .card.mobui-card-el{width: 160px !important;margin: 0 !important;flex-shrink: 0;display: flex;flex-direction: column;gap: 8px;padding: 0 !important;}body.mobui .card.mobui-card-el .card__view{width: 100%;height: 240px;padding-bottom: 0 !important;margin-bottom: 0;border-radius: 12px;position: relative;overflow: hidden;}body.mobui .card.mobui-card-el .card__view::after{content: '';position: absolute;inset: 0;border-radius: 12px;border: 1px solid rgba(255,255,255,0.16);box-shadow: inset 0 1px 2px rgba(255,255,255,0.16),inset 0 4px 16px rgba(0,0,0,0.08);pointer-events: none;z-index: 3;}body.mobui .card.mobui-card-el .card__img{position: absolute;inset: 0;width: 100%;height: 100%;object-fit: cover;border-radius: 12px;background-color: rgba(255,255,255,0.06);}body.mobui .card.mobui-card-el.focus .card__view::after,body.mobui .card.mobui-card-el.hover .card__view::after{border-color: rgba(255,255,255,0.48);}body.mobui .card.mobui-card-el .card__view::before{display: none !important;}body.mobui .card.mobui-card-el .card__vote,body.mobui .card.mobui-card-el .card__type,body.mobui .card.mobui-card-el .card__quality,body.mobui .card.mobui-card-el .card__age{display: none !important;}body.mobui .card.mobui-card-el .card__icons{top: auto;bottom: 8px;right: 8px;left: auto;z-index: 2;}.mobui-badges{position: absolute;left: 8px;top: 8px;display: flex;gap: 4px;z-index: 2;}.mobui-card__rating{position: absolute;left: 8px;bottom: 8px;z-index: 2;}body.mobui .card.mobui-card-el .card__title{font: 600 16px/20px var(--mu-sans) !important;color: #fff;margin: 0;padding: 0;max-height: 40px;overflow: hidden;display: -webkit-box;-webkit-line-clamp: 2;-webkit-box-orient: vertical;white-space: normal;}.mobui-meta{display: flex;align-items: center;gap: 8px;font: 500 12px/14px var(--mu-mono);color: var(--mu-text-2);white-space: nowrap;overflow: hidden;}.mobui-meta:empty{display: none;}.mobui-meta-row{display: flex;align-items: center;justify-content: space-between;gap: 8px;}.mobui-meta-row .mobui-meta{min-width: 0;}.mobui-time{display: flex;align-items: center;gap: 6px;flex-shrink: 0;font: 500 12px/14px var(--mu-mono);color: #fff;white-space: nowrap;}body.mobui .card.mobui-card-el.card--collection .card__view{height: auto;}body.mobui .items-line.mobui-hero-source,body.mobui .items-line.mobui-hidden-line{display: none !important;}body.mobui .mobui-line--wide .card__icons{display: none !important;}body.mobui .mobui-line--wide .card.mobui-card-el{width: 240px !important;}body.mobui .mobui-line--wide .card.mobui-card-el .card__view{height: 136px;}.mobui-wide-img{position: absolute;inset: 0;width: 100%;height: 100%;object-fit: cover;border-radius: 12px;z-index: 1;opacity: 0;transition: opacity 0.25s;}.mobui-wide-img.loaded{opacity: 1;}body.mobui .mobui-line--wide .card__img{opacity: 0;}.mobui-wide-logo{position: absolute;left: 50%;top: 50%;max-width: calc(196px * var(--mu-logo-scale, 1));max-height: calc(40px * var(--mu-logo-scale, 1));width: auto;height: auto;object-fit: contain;transform: translate(-50%,-50%);z-index: 2;opacity: 0;pointer-events: none;transition: opacity 0.25s;}.mobui-wide-logo.loaded{opacity: 1;}.mobui-wide-logo{z-index: 3;}.mobui-wide-logo.mobui-wide-logo--light{-webkit-filter: brightness(0) invert(1);filter: brightness(0) invert(1);}.mobui-has-progress .mobui-card__rating{bottom: 22px;}.mobui-wide-watch{position: absolute;right: 12px;bottom: 11px;z-index: 3;display: flex;align-items: center;gap: 4px;}.mobui-has-progress .mobui-wide-watch{bottom: 25px;}.mobui-wide-watch--series{gap: 8px;}.mobui-wide-watch svg{width: 16px;height: 16px;}.mobui-wide-watch__text{display: flex;align-items: center;gap: 6px;font: 500 12px/14px var(--mu-mono);color: #fff;white-space: nowrap;}.mobui-progress{position: absolute;left: 8px;right: 8px;bottom: 8px;height: 4px;border-radius: 4px;background: rgba(255,255,255,0.24);-webkit-backdrop-filter: blur(8px);backdrop-filter: blur(8px);overflow: hidden;z-index: 2;}.mobui-progress>div{height: 100%;background: #fff;border-radius: 4px;}.mobui-title-row{display: flex;align-items: center;justify-content: space-between;gap: 8px;}.mobui-title-row .card__title{-webkit-line-clamp: 1 !important;min-width: 0;}.mobui-episode{display: flex;align-items: center;gap: 8px;flex-shrink: 0;}.mobui-episode svg{width: 16px;height: 16px;}.mobui-episode__text,.mobui-notice__episode{display: flex;align-items: center;gap: 6px;font: 500 12px/14px var(--mu-mono);color: #fff;white-space: nowrap;}.mobui-hero{margin-bottom: 38px;}.mobui-hero{overflow: hidden;}.mobui-hero__track{display: flex;touch-action: pan-y;transition: transform 0.45s cubic-bezier(0.22,0.61,0.36,1);will-change: transform;}.mobui-hero__track.dragging{transition: none;}.mobui-hero__slide{flex: 0 0 100%;box-sizing: border-box;padding: 0 24px 24px;}.mobui-hero__poster{position: relative;width: 100%;aspect-ratio: 354 / 532;border-radius: 24px;background: rgba(255,255,255,0.06);}.mobui-hero__shadow{position: absolute;left: 16px;right: 16px;bottom: 4px;height: 31.2%;border-radius: 16px;background: #d9d9d9;box-shadow: 0 8px 24px rgba(0,0,0,0.56);z-index: -1;pointer-events: none;}.mobui-hero__poster>img{position: absolute;inset: 0;width: 100%;height: 100%;object-fit: cover;border-radius: 24px;}.mobui-hero__poster::after{content: '';position: absolute;inset: 0;border-radius: 24px;box-shadow: inset 0 2px 4px rgba(255,255,255,0.2),inset 0 4px 16px rgba(0,0,0,0.08);pointer-events: none;}.mobui-hero__poster::before{content: '';position: absolute;inset: 0;z-index: 1;border-radius: 24px;border: 1px solid rgba(255,255,255,0.48);mix-blend-mode: overlay;pointer-events: none;}.mobui-hero__badges{position: absolute;left: 20px;top: 20px;display: flex;gap: 8px;z-index: 2;}.mobui-hero__rating{position: absolute;right: 20px;top: 20px;z-index: 2;}.mobui-hero__bottom{position: absolute;left: 20px;right: 20px;bottom: 20px;display: flex;align-items: center;justify-content: space-between;z-index: 2;}.mobui-hero__watch{width: 180px;box-sizing: border-box;padding: 14px 24px;}.mobui-hero__watch svg{width: 10px;height: 16px;}.mobui-hero__actions{display: flex;align-items: center;gap: 8px;padding: 5px;border-radius: 999px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);}.mobui-hero__book,.mobui-hero__add{width: 32px;height: 32px;box-sizing: border-box;border-radius: 16px;border: 1px solid transparent;display: flex;align-items: center;justify-content: center;cursor: pointer;-webkit-tap-highlight-color: transparent;transition: background 0.15s,border-color 0.15s;}.mobui-hero__book svg,.mobui-hero__add svg{width: 16px;height: 16px;}.mobui-hero__book:active,.mobui-hero__add:active{background: rgba(255,255,255,0.08);border-color: rgba(255,255,255,0.16);}.mobui-hero__book.on path{fill: #fff;}.mobui-hero__div{width: 1px;height: 16px;background: rgba(255,255,255,0.16);}.mobui-hero__pager{display: flex;align-items: center;gap: 12px;width: max-content;margin: 0 auto;padding: 8px 13px;border-radius: 999px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);}.mobui-hero__dots{display: flex;align-items: center;gap: 12px;}.mobui-hero__dot{width: 6px;height: 6px;border-radius: 4px;background: rgba(255,255,255,0.48);transition: width 0.3s,background 0.3s;cursor: pointer;}.mobui-hero__dot{position: relative;overflow: hidden;}.mobui-hero__dot.active{width: 32px;}.mobui-hero__dot::after{content: '';position: absolute;left: 0;top: 0;bottom: 0;width: 0;border-radius: 4px;background: #fff;}.mobui-hero__dot.active.run::after{animation: mobui-dot-fill 7s linear forwards;}.mobui-hero.holding .mobui-hero__dot.active.run::after{animation-play-state: paused;}.mobui-hero.paused .mobui-hero__dot.active::after{width: 100%;}@keyframes mobui-dot-fill{from{width: 0;}to{width: 100%;}}.mobui-hero__pause{width: 16px;height: 16px;cursor: pointer;}.mobui-hero__pause svg{width: 16px;height: 16px;}.mobui-hero__pause svg + svg{display: none;}.mobui-hero.paused .mobui-hero__pause svg{display: none;}.mobui-hero.paused .mobui-hero__pause svg + svg{display: block;}.mobui-tabbar{position: fixed;left: 16px;right: 16px;bottom: 24px;z-index: 60;display: flex;align-items: center;gap: 8px;}.mobui-tabbar__back{display: none;flex-shrink: 0;width: 56px;height: 56px;box-sizing: border-box;border-radius: 999px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);box-shadow: 0 8px 30px rgba(0,0,0,0.28);align-items: center;justify-content: center;cursor: pointer;}.mobui-tabbar__back svg{width: 24px;height: 24px;}.mobui-tabbar.with-back .mobui-tabbar__back{display: flex;}.mobui-tabbar__tabs{flex: 1;display: flex;padding: 3px 4px;border-radius: 999px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);filter: drop-shadow(0 8px 15px rgba(0,0,0,0.28));}.mobui-tab{flex: 1 0 0;min-width: 0;height: 48px;border-radius: 24px;display: flex;flex-direction: column;align-items: center;justify-content: center;gap: 4px;color: var(--mu-text-2);cursor: pointer;-webkit-tap-highlight-color: transparent;transition: background 0.2s,color 0.2s;}.mobui-tab__icon svg{width: 20px;height: 20px;}.mobui-tab__label{font: 700 10px/12px var(--mu-mono);text-transform: uppercase;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;max-width: 100%;}.mobui-tab.active{background: #fff;color: var(--mu-dark);}body.player--viewing .mobui-tabbar,body.player--viewing .mobui-head,body.mobui-player-open .mobui-tabbar,body.mobui-player-open .mobui-head,body.mobui-player-open .mobui-drawer,body.mobui-player-open .mobui-sheet,body.mobui-drawer-open .mobui-tabbar,body.mobui-sheet-open .mobui-tabbar,body.settings--open .mobui-tabbar,body.selectbox--open .mobui-tabbar,body.keyboard-input--visible .mobui-tabbar{display: none;}.mobui-drawer,.mobui-sheet{position: fixed;inset: 0;z-index: 70;visibility: hidden;pointer-events: none;}.mobui-drawer.open,.mobui-sheet.open{visibility: visible;pointer-events: auto;}.mobui-drawer__scrim,.mobui-sheet__scrim{position: absolute;inset: 0;background: rgba(0,0,0,0.64);opacity: 0;transition: opacity 0.25s;}.mobui-drawer.open .mobui-drawer__scrim,.mobui-sheet.open .mobui-sheet__scrim{opacity: 1;}.mobui-drawer__panel{position: absolute;left: 0;top: 0;bottom: 0;width: 296px;max-width: 86vw;box-sizing: border-box;padding: var(--mu-safe-top) 8px calc(var(--mu-safe-bottom) + 16px);border-right: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(32px);backdrop-filter: blur(32px);box-shadow: 0 8px 30px rgba(0,0,0,0.28);transform: translateX(-100%);transition: transform 0.25s ease;display: flex;flex-direction: column;}.mobui-drawer.open .mobui-drawer__panel{transform: none;}.mobui-drawer__body,.mobui-edit{flex: 1;min-height: 0;overflow-y: auto;-webkit-overflow-scrolling: touch;display: flex;flex-direction: column;gap: 12px;scrollbar-width: none;}.mobui-drawer__body::-webkit-scrollbar,.mobui-edit::-webkit-scrollbar{display: none;}.mobui-drawer__body>.mobui-divider{margin: 0 8px;}.mobui-profile{display: flex;align-items: center;gap: 16px;padding: 11px 8px;border-radius: 24px;}.mobui-profile__name{font: 600 16px/20px var(--mu-sans);color: #fff;}.mobui-drawer .menu{width: auto !important;padding: 0 !important;margin: 0 !important;display: flex;flex-direction: column;gap: 12px;}.mobui-drawer .menu__case{padding: 0 !important;margin: 0 !important;}.mobui-drawer .menu__list{padding: 0 !important;margin: 0 !important;list-style: none;}.mobui-drawer .menu__split{height: 1px;margin: 0 8px;padding: 0;background: rgba(255,255,255,0.08);border: 0;}.mobui-drawer .menu__item{display: flex !important;align-items: center;gap: 16px;padding: 11px 15px !important;margin: 0 !important;border: 1px solid transparent;border-radius: 16px !important;background: transparent !important;color: #fff !important;box-shadow: none !important;transform: none !important;cursor: pointer;}.mobui-drawer .menu .menu__item.hidden{display: none !important;}.mobui-drawer .menu__item.mobui-active{background: #fff !important;color: #292929 !important;}.mobui-drawer .menu__item.mobui-active .menu__text,.mobui-drawer .menu__item.mobui-active .menu__ico{color: #292929 !important;}.mobui-drawer .menu__item.mobui-active .menu__ico svg:not([viewBox=\"0 0 24 24\"]){color: #292929;}.mobui-drawer .menu__item .menu__ico [stroke]{stroke: currentColor !important;}.mobui-drawer .menu__item:not(.mobui-active):active,.mobui-drawer .menu__item.mobui-pressed:not(.mobui-active){background: rgba(255,255,255,0.08) !important;border-color: rgba(255,255,255,0.06);}.mobui-drawer .menu__ico{flex-shrink: 0;width: 24px !important;height: 24px !important;margin: 0 !important;display: flex;align-items: center;justify-content: center;}.mobui-drawer .menu__ico svg,.mobui-drawer .menu__ico img{width: 24px !important;height: 24px !important;}.mobui-drawer .menu__ico svg:not([viewBox=\"0 0 24 24\"]){width: 22px !important;height: 22px !important;color: #fff;fill: currentColor;}.mobui-drawer .menu__text{font: 500 16px/20px var(--mu-sans) !important;color: #fff !important;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;padding: 0 !important;margin: 0 !important;opacity: 1 !important;}.mobui-edit{display: none;}.mobui-drawer.editing .mobui-drawer__body{display: none;}.mobui-drawer.editing .mobui-edit{display: flex;}.mobui-edit{margin: 0 -4px;padding: 0 4px;}.mobui-edit__head{padding: 11px 16px;font: 500 20px/24px var(--mu-sans);color: #fff;}.mobui-edit__list{position: relative;}.mobui-edit-item{position: relative;height: 48px;box-sizing: border-box;padding: 12px 16px;border-radius: 16px;border: 1px solid transparent;display: flex;align-items: center;justify-content: space-between;-webkit-user-select: none;user-select: none;cursor: pointer;background: transparent;}.mobui-edit-item__content{display: flex;align-items: center;gap: 16px;min-width: 0;}.mobui-edit-item__check{width: 16px;height: 16px;flex-shrink: 0;}.mobui-edit-item__check svg{width: 17.5px;height: 17.5px;margin: -0.75px;}.mobui-edit-item__check svg + svg{display: none;}.mobui-edit-item:not(.checked) .mobui-edit-item__check svg{display: none;}.mobui-edit-item:not(.checked) .mobui-edit-item__check svg + svg{display: block;}.mobui-edit-item__main{display: flex;align-items: center;gap: 12px;min-width: 0;}.mobui-edit-item:not(.checked) .mobui-edit-item__main{opacity: 0.5;}.mobui-edit-item__icon{width: 24px;height: 24px;flex-shrink: 0;display: flex;align-items: center;justify-content: center;}.mobui-edit-item__icon svg{width: 24px;height: 24px;}.mobui-edit-item__icon svg:not([viewBox=\"0 0 24 24\"]){width: 22px;height: 22px;color: #fff;fill: currentColor;}.mobui-edit-item__name{font: 500 16px/20px var(--mu-sans);color: #fff;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;}.mobui-edit-item__handle{width: 40px;height: 48px;margin: -12px -16px -12px 0;display: flex;align-items: center;justify-content: center;flex-shrink: 0;touch-action: none;cursor: grab;}.mobui-edit-item__handle svg{width: 16px;height: 16px;}.mobui-edit-item.dragging{z-index: 5;margin: 0 -4px;background: rgba(255,255,255,0.14);border-color: rgba(255,255,255,0.32);-webkit-backdrop-filter: blur(16px);backdrop-filter: blur(16px);filter: drop-shadow(0 2px 3px rgba(0,0,0,0.25)) drop-shadow(0 12px 14px rgba(0,0,0,0.45));transition: none;}.mobui-edit-item.dragging .mobui-edit-item__handle{cursor: grabbing;}.mobui-edit__buttons{display: flex;flex-shrink: 0;margin-top: 12px;padding: 0 16px 24px;gap: 16px;align-items: center;}.mobui-edit__done{width: 132px;box-sizing: border-box;}body.mobui .settings__layer{background: rgba(0,0,0,0.64) !important;}body.mobui .settings__content{top: 0 !important;bottom: 0 !important;left: auto !important;right: 0 !important;width: 296px !important;max-width: 86vw;height: 100% !important;max-height: none !important;box-sizing: border-box;padding: calc(var(--mu-safe-top) + 12px) 8px var(--mu-safe-bottom) !important;border-radius: 0 !important;border-left: 1px solid var(--mu-glass-border);background: var(--mu-glass) !important;-webkit-backdrop-filter: blur(32px);backdrop-filter: blur(32px);box-shadow: 0 8px 30px rgba(0,0,0,0.28);transform: translate3d(100%,0,0) !important;transition: transform 0.25s ease !important;-webkit-animation: none !important;animation: none !important;display: flex !important;flex-direction: column;overflow: hidden !important;}body.mobui.settings--open .settings__content{transform: translate3d(0,0,0) !important;}body.mobui .settings__head{flex-shrink: 0;}body.mobui .settings__body{flex: 1;min-height: 0;overflow: hidden;position: relative;}body.mobui .settings__body>.scroll{height: 100% !important;max-height: none !important;overflow-y: auto !important;-webkit-overflow-scrolling: touch;overscroll-behavior: contain;}body.mobui .settings__head{padding: 11px 16px !important;margin-bottom: 12px;background: transparent !important;}body.mobui .settings__title{font: 500 20px/24px var(--mu-sans) !important;color: #fff;}body.mobui .settings__body .scroll{max-height: none !important;}body.mobui .settings__body .scroll__content{padding: 0 0 24px !important;}body.mobui .settings-folder{display: flex !important;align-items: center;gap: 16px;height: 48px;box-sizing: border-box;padding: 12px 16px !important;margin: 0 !important;border-radius: 16px !important;background: transparent !important;border: 1px solid transparent;}body.mobui .settings-folder.focus,body.mobui .settings-folder.hover{background: rgba(255,255,255,0.08) !important;border-color: rgba(255,255,255,0.24);}body.mobui .settings-folder__icon{flex-shrink: 0;width: 24px !important;height: 24px !important;margin: 0 !important;display: flex;align-items: center;justify-content: center;}body.mobui .settings-folder__icon>svg,body.mobui .settings-folder__icon>img{width: 22px !important;height: 22px !important;}body.mobui .settings-folder__icon>svg[width=\"24\"]{width: 24px !important;height: 24px !important;}body.mobui .settings-folder__name{flex: 1;min-width: 0;font: 500 16px/20px var(--mu-sans) !important;color: #fff !important;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;}body.mobui .settings-folder .mobui-chevron{flex-shrink: 0;}.mobui-settings-divider{margin: 12px 8px;}body.mobui .settings-param,body.mobui .settings-param-title{padding-left: 16px !important;padding-right: 16px !important;border-radius: 16px !important;}body.mobui .settings-param__name{font: 500 16px/20px var(--mu-sans) !important;}body.mobui .settings-param__value{font: 500 12px/16px var(--mu-mono) !important;color: var(--mu-text-2) !important;}body.mobui .settings-param__descr{font: 400 12px/18px var(--mu-sans) !important;color: var(--mu-text-2) !important;}body.mobui .settings-param-title>span{font: 500 12px/16px var(--mu-mono) !important;text-transform: uppercase;color: var(--mu-text-3) !important;}body.mobui .settings-param.focus,body.mobui .settings-param.hover{background: rgba(255,255,255,0.08) !important;}body.mobui .main-search{background: transparent !important;z-index: 30;}body.mobui.search--open .wrap,body.mobui.search--open .head{display: none !important;}body.mobui .main-search>.scroll>.scroll__content{padding: calc(var(--mu-safe-top) + 8px) 0 0 !important;}body.mobui .main-search>.scroll>.scroll__content>.scroll__body{padding-bottom: calc(112px + var(--mu-safe-bottom)) !important;}body.mobui .main-search .head-backward{padding: 16px 24px 16px !important;margin: 0 !important;background: transparent !important;height: auto;display: block !important;}body.mobui .main-search .head-backward__button{display: none !important;}body.mobui .main-search .head-backward__title{font: 400 24px/32px var(--mu-sans) !important;color: #fff;text-align: left !important;padding: 0 !important;margin: 0 !important;}body.mobui .search__body{padding: 0 !important;display: flex;flex-direction: column;gap: 24px;margin-top: 16px;}body.mobui .search__body>div:empty{display: none;}body.mobui .search__input{display: none !important;}body.mobui .search__keypad{padding: 0 24px !important;margin: 0 !important;}body.mobui .search__keypad .simple-keyboard{padding: 0 !important;background: none !important;}body.mobui .main-search .simple-keyboard-buttons{display: none !important;}.mobui-search-field{display: flex;align-items: center;gap: 12px;padding: 11px 16px;border-radius: 16px;border: 1px solid rgba(255,255,255,0.16);background: rgba(255,255,255,0.08);-webkit-backdrop-filter: blur(16px);backdrop-filter: blur(16px);}.mobui-search-field__icon,.mobui-search-field__icon svg{width: 20px;height: 20px;flex-shrink: 0;}body.mobui .mobui-search-field .simple-keyboard-input{flex: 1;min-width: 0;height: 24px !important;padding: 0 !important;margin: 0 !important;border: 0 !important;border-radius: 0 !important;background: transparent !important;box-shadow: none !important;outline: none;font: 400 16px/24px var(--mu-sans) !important;color: #fff !important;}body.mobui .mobui-search-field .simple-keyboard-input::placeholder{color: var(--mu-text-3);opacity: 1;}.mobui-search-field__clear{display: none;width: 24px;height: 24px;flex-shrink: 0;border-radius: 999px;background: rgba(255,255,255,0.12);align-items: center;justify-content: center;cursor: pointer;}.mobui-search-field__clear svg{width: 16px;height: 16px;}.mobui-search-field.filled .mobui-search-field__clear{display: flex;}body.mobui .search__history,body.mobui .search__sources{padding: 0 !important;margin: 0 !important;}body.mobui .search__history .scroll__body,body.mobui .search__sources .scroll__body{display: flex;gap: 8px;padding: 0 24px !important;width: max-content;}body.mobui .search__history .scroll,body.mobui .search__sources .scroll,body.mobui .search__history .scroll__content,body.mobui .search__sources .scroll__content{padding: 0 !important;}body.mobui .search-history-empty{display: none !important;}body.mobui .search-history-key{margin: 0 !important;padding: 8px 14px 8px 12px !important;border-radius: 12px !important;border: 1px solid rgba(255,255,255,0.16);background: rgba(255,255,255,0.08) !important;-webkit-backdrop-filter: blur(16px);backdrop-filter: blur(16px);color: #fff !important;}body.mobui .search-history-key>div{display: flex;align-items: center;gap: 8px;font: 400 14px/20px var(--mu-sans) !important;padding: 0 !important;}body.mobui .search-history-key::before,body.mobui .search-history-key>div::before{display: none !important;}.mobui-clock svg{width: 16px;height: 16px;}body.mobui .search-history-key.focus,body.mobui .search-history-key.hover{background: rgba(255,255,255,0.16) !important;}body.mobui .search-source{display: flex !important;align-items: center;gap: 8px;margin: 0 !important;padding: 7px 16px !important;height: 34px !important;min-height: 0 !important;box-sizing: border-box;border-radius: 999px !important;border: 1px solid rgba(255,255,255,0.16);background: rgba(255,255,255,0.08) !important;-webkit-backdrop-filter: blur(16px);backdrop-filter: blur(16px);color: var(--mu-text-2) !important;}body.mobui .search-source__tab{font: 500 12px/16px var(--mu-mono) !important;text-transform: uppercase;color: inherit !important;white-space: nowrap;}body.mobui .search-source__count{margin: 0 -10px 0 0 !important;line-height: 16px !important;padding: 2px 8px !important;min-width: 0;height: auto;border-radius: 999px !important;background: rgba(255,255,255,0.12) !important;font: 500 12px/16px var(--mu-mono) !important;color: #fff !important;}body.mobui .search-source__count.mobui-empty{display: none !important;}body.mobui .search-source.active{background: #fff !important;border-color: #fff;color: var(--mu-dark) !important;}body.mobui .search-source.active .search-source__count{background: var(--mu-dark) !important;color: #fff !important;}body.mobui .search__results{padding: 0 !important;margin: 0 !important;}body.mobui .search__results .items-line{padding-bottom: 40px;}body.mobui .search-looking,body.mobui .search__results .broadcast__text{padding: 0 24px !important;font: 400 14px/20px var(--mu-sans) !important;color: var(--mu-text-2) !important;}.mobui-sheet__surface{position: absolute;left: 0;right: 0;bottom: 0;height: calc(100% - 328px);min-height: 60%;max-height: 100%;box-sizing: border-box;border-radius: 32px 32px 0 0;border: 1px solid var(--mu-glass-border);border-bottom: 0;background: var(--mu-glass);-webkit-backdrop-filter: blur(32px);backdrop-filter: blur(32px);box-shadow: 0 0 24px rgba(0,0,0,0.32);transform: translateY(100%);transition: transform 0.3s ease;display: flex;flex-direction: column;}.mobui-sheet.open .mobui-sheet__surface{transform: none;}.mobui-sheet__head{flex-shrink: 0;display: flex;align-items: center;justify-content: space-between;padding: 18px 16px 18px 24px;}.mobui-sheet__title{font: 400 24px/32px var(--mu-sans);color: #fff;}.mobui-sheet__close{width: 44px;height: 44px;box-sizing: border-box;border-radius: 999px;border: 1px solid rgba(255,255,255,0.06);background: rgba(255,255,255,0.08);-webkit-backdrop-filter: blur(16px);backdrop-filter: blur(16px);display: flex;align-items: center;justify-content: center;cursor: pointer;}.mobui-sheet__close svg{width: 24px;height: 24px;}.mobui-sheet__list{flex: 1;min-height: 0;overflow-y: auto;-webkit-overflow-scrolling: touch;padding: 0 24px calc(24px + var(--mu-safe-bottom));display: flex;flex-direction: column;gap: 16px;}.mobui-sheet__empty{padding: 24px 0;font: 400 14px/20px var(--mu-sans);color: var(--mu-text-2);}.mobui-notice{display: flex;gap: 16px;align-items: stretch;cursor: pointer;}.mobui-notice__poster{position: relative;flex-shrink: 0;width: 96px;height: 144px;box-sizing: border-box;padding: 4px;border-radius: 8px;border: 0;box-shadow: 0 4px 8px rgba(0,0,0,0.24);background: rgba(255,255,255,0.06);display: flex;flex-direction: column;justify-content: flex-end;align-items: flex-start;overflow: hidden;isolation: isolate;}.mobui-notice__poster img{position: absolute;inset: 0;width: 100%;height: 100%;object-fit: cover;border-radius: 8px;}.mobui-notice__poster::after{content: '';position: absolute;inset: 0;border-radius: inherit;pointer-events: none;border: 1px solid rgba(255,255,255,0.16);mix-blend-mode: overlay;}.mobui-notice__poster::before{content: '';position: absolute;inset: 0;z-index: 1;border-radius: inherit;pointer-events: none;box-shadow: inset 0 2px 2px rgba(255,255,255,0.16),inset 0 4px 16px rgba(0,0,0,0.08);}.mobui-notice__poster img{z-index: 0;}.mobui-notice__poster::after{z-index: 2;}.mobui-notice__poster .mobui-rating{position: relative;z-index: 3;}.mobui-notice__info{flex: 1;min-width: 0;display: flex;flex-direction: column;gap: 12px;}.mobui-notice__top{display: flex;align-items: center;justify-content: space-between;gap: 8px;}.mobui-notice__badges{display: flex;gap: 4px;}.mobui-notice__date{font: 500 12px/14px var(--mu-mono);color: var(--mu-text-3);text-transform: uppercase;white-space: nowrap;}.mobui-notice__content{flex: 1;min-height: 0;display: flex;flex-direction: column;gap: 12px;}.mobui-notice__title{font: 400 20px/24px var(--mu-sans);color: #fff;}.mobui-notice__descr{font: 400 12px/18px var(--mu-sans);color: var(--mu-text-2);overflow: hidden;display: -webkit-box;-webkit-line-clamp: 3;-webkit-box-orient: vertical;}.mobui-notice__descr .notice__footer{display: none;}body.mobui .player-info{padding-top: var(--mu-safe-top) !important;}body.mobui .player-panel{padding-bottom: var(--mu-safe-bottom) !important;}body.mobui .selectbox__content,body.mobui .modal__content{padding-bottom: var(--mu-safe-bottom);}.mobui-diag{position: fixed;left: 16px;right: 16px;top: 40%;z-index: 9999;margin: 0;padding: 12px;border-radius: 12px;background: rgba(0,0,0,0.85);color: #7CFC9A;font: 500 11px/16px var(--mu-mono);white-space: pre-wrap;word-break: break-all;}.mobui-toast{position: fixed;left: 16px;right: 16px;bottom: 96px;z-index: 61;display: flex;align-items: center;gap: 8px;padding: 6px 16px 6px 8px;box-sizing: border-box;border-radius: 999px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);filter: drop-shadow(0 8px 15px rgba(0,0,0,0.28));color: #fff;font-size: 15px;line-height: 20px;opacity: 0;transform: translateY(12px);pointer-events: none;transition: opacity 0.25s,transform 0.25s;}.mobui-toast.show{opacity: 1;transform: none;pointer-events: auto;}.mobui-toast__icon{display: flex;align-items: center;justify-content: center;width: 40px;height: 40px;flex-shrink: 0;}.mobui-toast svg{width: 40px;height: 40px;flex-shrink: 0;}.mobui-toast__icon--sm{border-radius: 50%;background: rgba(255,255,255,0.08);}.mobui-toast__icon--sm svg{width: 16px;height: 16px;}.mobui-toast__icon--sm path{fill: #fff;}.mobui-toast__text{min-width: 0;overflow: hidden;white-space: nowrap;text-overflow: ellipsis;}body.mobui-sheet-open .mobui-toast,body.player--viewing .mobui-toast,body.mobui-player-open .mobui-toast{display: none;}body.mobui .selectbox__layer{background: rgba(0,0,0,0.64);-webkit-backdrop-filter: none !important;backdrop-filter: none !important;}body.mobui .selectbox__content{box-sizing: border-box;border: 0 !important;background: var(--mu-glass) !important;-webkit-backdrop-filter: blur(32px);backdrop-filter: blur(32px);box-shadow: 0 0 24px rgba(0,0,0,0.32);padding-bottom: calc(16px + var(--mu-safe-bottom));font-size: 16px;}@media screen and (max-width: 480px){body.mobui .selectbox__content{left: 0 !important;right: 0 !important;width: auto !important;max-height: calc(100% - var(--mu-safe-top) - 64px);border-radius: 32px 32px 0 0 !important;}}@media screen and (min-width: 481px){body.mobui .selectbox__content{top: 0 !important;bottom: auto !important;height: 100% !important;max-height: none;width: 296px !important;max-width: 86vw;border-radius: 0 !important;padding-top: calc(var(--mu-safe-top) + 12px);padding-right: env(safe-area-inset-right,0px);padding-bottom: var(--mu-safe-bottom);box-shadow: 0 8px 30px rgba(0,0,0,0.28);}body.mobui .selectbox__content .mobui-sheet__border{border: 0;border-left: 1px solid var(--mu-glass-border);border-radius: 0;}}body.mobui .selectbox__content::after{display: none !important;}body.mobui .mobui-sheet__border{position: absolute;inset: 0;z-index: 50;border: 1px solid var(--mu-glass-border);border-bottom: 0;border-radius: inherit;pointer-events: none;-webkit-transform: translateZ(0);transform: translateZ(0);}body.mobui .selectbox__head{display: flex;align-items: center;justify-content: space-between;gap: 16px;padding: 18px 16px 18px 24px !important;}body.mobui .selectbox__title{font: 400 24px/32px var(--mu-sans) !important;color: #fff;min-width: 0;overflow: hidden;text-overflow: ellipsis;white-space: nowrap;}body.mobui .selectbox__head .mobui-sheet__close{flex-shrink: 0;}body.mobui .selectbox-item{margin: 0 8px;padding: 12px 16px !important;border-radius: 16px;border: 1px solid transparent;background: transparent !important;color: #fff !important;transform: none !important;}body.mobui .selectbox-item.focus,body.mobui .selectbox-item:active{background: rgba(255,255,255,0.08) !important;border-color: rgba(255,255,255,0.06);color: #fff !important;}body.mobui .selectbox-item__title{font: 400 16px/20px var(--mu-sans) !important;color: #fff !important;}body.mobui .selectbox-item__subtitle{margin-top: 4px !important;font: 400 12px/18px var(--mu-sans) !important;color: var(--mu-text-2) !important;opacity: 1 !important;}body.mobui .selectbox-item--checkbox{padding-right: 48px !important;}body.mobui .selectbox-item__checkbox{top: 50% !important;right: 16px !important;width: 16px !important;height: 16px !important;margin-top: -8px;border: 0 !important;border-radius: 0 !important;background: none !important;}body.mobui .selectbox-item__checkbox::after{display: none !important;}body.mobui .selectbox-item__checkbox svg{display: block;width: 17.5px;height: 17.5px;margin: -0.75px;}body.mobui .selectbox-item__checkbox svg + svg{display: none;}body.mobui .selectbox-item:not(.selectbox-item--checked) .selectbox-item__checkbox svg{display: none;}body.mobui .selectbox-item:not(.selectbox-item--checked) .selectbox-item__checkbox svg + svg{display: block;opacity: 0.48;}body.mobui .selectbox-item__lock{right: 16px !important;margin-top: -10px !important;opacity: 0.48 !important;}body.mobui .selectbox-item__lock>svg{width: 20px !important;height: 20px !important;display: block;}body.mobui .selectbox .settings-param-title{padding: 16px 24px 8px !important;margin: 0 !important;}body.mobui .selectbox .settings-param-title>span{font: 500 12px/14px var(--mu-mono) !important;color: var(--mu-text-3) !important;text-transform: uppercase;letter-spacing: 0;}body.mobui .card .card__view{transition: transform 0.25s ease,box-shadow 0.25s ease !important;}body.mobui .card.mobui-press .card__view,body.mobui .card.mobui-card-el.mobui-press .card__view{transform: scale(1.04) !important;box-shadow: 0 8px 16px rgba(0,0,0,0.48) !important;z-index: 2;}body.mobui .items-line .scroll--horizontal{padding-top: 16px !important;padding-bottom: 24px !important;margin-top: -16px !important;margin-bottom: -24px !important;}body.mobui .selectbox .scroll__content{padding: 0 0 8px !important;}body.mobui .selectbox .scroll--mask{-webkit-mask-image: none !important;mask-image: none !important;}body.mobui .items-line__head.mobui-person-head{margin-bottom: 24px;}.mobui-person{flex: 1;min-width: 0;display: flex;align-items: center;gap: 16px;padding-right: 16px;box-sizing: border-box;border-radius: 999px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);cursor: pointer;}.mobui-person:active{background: rgba(255,255,255,0.08);}.mobui-person__photo{width: 64px;height: 64px;flex-shrink: 0;border-radius: 50%;overflow: hidden;position: relative;margin: -1px 0 -1px -1px;background: rgba(255,255,255,0.06);}.mobui-person__photo::after{content: '';position: absolute;inset: 0;border-radius: 50%;border: 1px solid #fff;mix-blend-mode: overlay;}.mobui-person__photo img{width: 100%;height: 100%;object-fit: cover;display: block;}.mobui-person__body{flex: 1;min-width: 0;display: flex;flex-direction: column;gap: 4px;}.mobui-person__name{font: 500 16px/20px var(--mu-sans);color: #fff;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;}.mobui-person__roles{overflow: hidden;white-space: nowrap;}.mobui-person__roles:empty{display: block;min-height: 14px;}.mobui-person--sm .mobui-person__body{justify-content: center;}.mobui-person__go{width: 24px;height: 24px;flex-shrink: 0;}.mobui-person__go svg{width: 24px;height: 24px;}body.mobui-onl .explorer__left,body.mobui-onl .explorer__files-head,body.mobui-onl .online-prestige-watched{display: none !important;}body.mobui-onl .explorer,body.mobui-onl .explorer__files{width: 100% !important;padding: 0 !important;}body.mobui-onl .explorer__files-body .scroll__body{display: flex !important;flex-direction: column;gap: 24px;padding: 0 16px calc(112px + var(--mu-safe-bottom)) !important;}.mobui-online{order: -100000;display: flex;flex-direction: column;gap: 16px;margin: 0 -8px;padding: 0 8px;}.mobui-online__cover{margin: 0 -8px;}.mobui-online__poster{position: relative;height: 240px;border-radius: 24px;overflow: hidden;background: rgba(255,255,255,0.04);}.mobui-online__poster::before{content: '';position: absolute;inset: 0;z-index: 4;border-radius: 24px;border: 1px solid rgba(255,255,255,0.48);mix-blend-mode: overlay;pointer-events: none;}.mobui-online__poster::after{content: '';position: absolute;inset: 0;z-index: 2;border-radius: 24px;background: linear-gradient(180deg,rgba(0,0,0,0) 55%,rgba(0,0,0,0.48) 100%);pointer-events: none;}.mobui-online__img{position: absolute;inset: 0;width: 100%;height: 100%;object-fit: cover;opacity: 0;transition: opacity 0.3s;}.mobui-online__img.loaded{opacity: 1;}.mobui-online__logo{position: absolute;left: 50%;top: 45%;max-width: min(92%, calc(60% * var(--mu-logo-scale, 1)));max-height: calc(72px * var(--mu-logo-scale, 1));transform: translate(-50%,-50%);object-fit: contain;z-index: 3;opacity: 0;transition: opacity 0.3s;}.mobui-online__logo.loaded{opacity: 1;}.mobui-online__badges{position: absolute;left: 16px;top: 16px;right: 16px;z-index: 3;display: flex;gap: 4px;overflow: hidden;}.mobui-online__favs{margin-left: auto;flex-shrink: 0;padding: 3px;border-radius: 999px;border: 1px solid rgba(255,255,255,0.08);background: rgba(41,41,41,0.32);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);}.mobui-online__fav{width: 32px;height: 32px;border-radius: 16px;display: flex;align-items: center;justify-content: center;cursor: pointer;-webkit-tap-highlight-color: transparent;}.mobui-online__fav:active{background: rgba(255,255,255,0.08);}.mobui-online__fav svg{width: 16px;height: 16px;}.mobui-online__fav.on path{fill: #fff;}.mobui-online--trailer .mobui-online__fav{display: none;}.mobui-online__bottom{position: absolute;left: 16px;right: 16px;bottom: 16px;z-index: 3;display: flex;align-items: center;gap: 16px;}.mobui-online__watch{padding: 10px 16px;gap: 8px;}.mobui-online__watch svg{width: 10px;height: 16px;}.mobui-online__bottom .mobui-online__progress{display: none;}.mobui-online__progress{min-width: 0;font: 500 12px/14px var(--mu-mono);color: #fff;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;}.mobui-online--trailer .mobui-online__poster{display: none;}.mobui-online--trailer .mobui-online__cover{margin: 0 -16px;}.mobui-online__trailer{position: relative;aspect-ratio: 16 / 9;background: #000;overflow: hidden;-webkit-tap-highlight-color: transparent;}.mobui-online__yt{position: absolute;left: 0;width: 100%;height: 220%;top: 50%;-webkit-transform: translateY(-50%);transform: translateY(-50%);pointer-events: none;}.mobui-online__yt iframe{position: absolute;inset: 0;width: 100%;height: 100%;border: 0;display: block;pointer-events: none;}.mobui-online__poster-img{position: absolute;inset: 0;width: 100%;height: 100%;object-fit: cover;display: block;transition: opacity 0.5s ease;}.mobui-online__trailer.playing .mobui-online__poster-img{opacity: 0;}.mobui-online__sound{position: absolute;right: 12px;bottom: 12px;width: 36px;height: 36px;border-radius: 50%;display: flex;align-items: center;justify-content: center;border: 1px solid rgba(255,255,255,0.08);background: rgba(41,41,41,0.32);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);}.mobui-online__sound svg{width: 16px;height: 16px;}.mobui-online__sound svg + svg,.mobui-online__trailer.sound .mobui-online__sound svg:first-child{display: none;}.mobui-online__trailer.sound .mobui-online__sound svg + svg{display: block;}.mobui-online__actions{display: flex;gap: 12px;padding: 16px 16px 0;}.mobui-online__actions .mobui-online__watch{flex: 1;padding: 14px 24px;}.mobui-online__book{width: 48px;height: 48px;flex-shrink: 0;border-radius: 50%;display: flex;align-items: center;justify-content: center;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);}.mobui-online__book svg{width: 16px;height: 16px;}.mobui-online__book.on path{fill: #fff;}.mobui-online__title{font: 500 32px/40px var(--mu-sans);color: #fff;margin-top: 8px;}.mobui-online__meta{margin-top: -8px;}.mobui-online__rates{display: flex;gap: 8px;}.mobui-online__rate{flex: 1;min-width: 0;display: flex;flex-direction: column;align-items: center;gap: 4px;padding: 8px;border-radius: 12px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);}.mobui-online__rate b{font: 500 16px/20px var(--mu-mono);color: #fff;}.mobui-online__rate small{font: 500 10px/12px var(--mu-mono);color: var(--mu-text-2);}.mobui-online__descr{font: 400 16px/24px var(--mu-sans);color: #fff;display: -webkit-box;-webkit-line-clamp: 2;-webkit-box-orient: vertical;overflow: hidden;}.mobui-online--open .mobui-online__descr{-webkit-line-clamp: unset;display: block;}.mobui-online__more{align-self: flex-start;display: flex;align-items: center;gap: 4px;padding: 7px 5px 7px 12px;border-radius: 8px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);font: 400 14px/16px var(--mu-mono);color: #fff;cursor: pointer;-webkit-tap-highlight-color: transparent;}.mobui-online__more:active{background: rgba(255,255,255,0.16);}.mobui-online__more .mobui-chevron{display: flex;transform: rotate(90deg);transition: transform 0.2s;}.mobui-online--open .mobui-online__more .mobui-chevron{transform: rotate(-90deg);}.mobui-online__people{display: none;gap: 8px;margin: 0 -16px;padding: 0 16px;overflow-x: auto;-webkit-overflow-scrolling: touch;scrollbar-width: none;}.mobui-online__people::-webkit-scrollbar{display: none;}.mobui-online--open .mobui-online__people:not(:empty){display: flex;}.mobui-online__facts,.mobui-online__crew{display: none;}.mobui-online--open .mobui-online__facts:not(:empty){display: flex;gap: 8px;}.mobui-online--open .mobui-online__crew:not(:empty){display: flex;}.mobui-person--sm{flex: none;gap: 12px;max-width: 240px;}.mobui-person--sm .mobui-person__photo{width: 48px;height: 48px;display: flex;align-items: center;justify-content: center;font: 500 16px/20px var(--mu-sans);color: var(--mu-text-2);}.mobui-person--sm .mobui-person__name{font-size: 14px;line-height: 16px;}.mobui-person--sm .mobui-person__roles{font: 400 12px/14px var(--mu-mono);color: var(--mu-text-3);text-overflow: ellipsis;}.mobui-online__row{display: flex;gap: 8px;margin-top: 8px;}.mobui-online__row--pick{margin-top: 0;}.mobui-online__ctl,.mobui-online__pick{display: flex;align-items: center;gap: 8px;box-sizing: border-box;border-radius: 12px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);color: #fff;font: 400 14px/16px var(--mu-mono);white-space: nowrap;cursor: pointer;-webkit-tap-highlight-color: transparent;}.mobui-online__ctl{padding: 9px 12px;}.mobui-online__ctl:active,.mobui-online__pick:active,.mobui-online__ctl.on{background: rgba(255,255,255,0.16);}.mobui-online__ctl svg{width: 18px;height: 18px;flex-shrink: 0;}.mobui-online__ctl i{display: flex;}.mobui-online__source{flex: 1;min-width: 0;}.mobui-online__source .mobui-online__name{flex: 1;min-width: 0;overflow: hidden;text-overflow: ellipsis;}.mobui-online__source svg,.mobui-online__pick svg{width: 16px;height: 16px;transform: rotate(90deg);opacity: 0.64;}.mobui-online__q{padding: 2px 6px;border-radius: 6px;background: rgba(255,255,255,0.16);font: 500 12px/14px var(--mu-mono);}.mobui-online__pick{flex: 1;min-width: 0;justify-content: space-between;padding: 8px 16px;}.mobui-online__pick>div{display: flex;flex-direction: column;gap: 4px;min-width: 0;}.mobui-online__pick small{font: 400 12px/14px var(--mu-mono);color: var(--mu-text-3);}.mobui-online__pick b{font: 500 14px/16px var(--mu-sans);color: #fff;overflow: hidden;text-overflow: ellipsis;}body.mobui-onl .online-prestige.mobui-ep{display: flex !important;flex-direction: column;gap: 16px;padding: 0 !important;margin: 0 !important;background: none !important;border-radius: 0 !important;box-shadow: none !important;min-height: 0 !important;}body.mobui-onl .mobui-ep>.online-prestige__body{display: none !important;}body.mobui-onl .mobui-ep .online-prestige__img{position: relative;width: 100% !important;height: auto !important;aspect-ratio: 16 / 9;margin: 0 !important;border-radius: 16px;overflow: hidden;flex-shrink: 0;background: rgba(255,255,255,0.04);}body.mobui-onl .mobui-ep .online-prestige__img>img{width: 100%;height: 100%;object-fit: cover;border-radius: 16px;}body.mobui-onl .mobui-ep .online-prestige__episode-number,body.mobui-onl .mobui-ep .online-prestige__loader{display: none !important;}.mobui-ep__tags{position: absolute;inset: 16px;display: flex;flex-direction: column;justify-content: space-between;align-items: flex-start;pointer-events: none;}.mobui-ep__tags .mobui-badge{text-transform: none;}.mobui-ep__tags .mobui-ep__time:empty,.mobui-ep__tags .mobui-ep__se:empty{visibility: hidden;}body.mobui-onl .mobui-ep .online-prestige__timeline{position: absolute;left: 16px;right: 16px;bottom: 8px;margin: 0;}body.mobui-onl .mobui-ep .online-prestige__viewed{top: 12px !important;right: 12px !important;left: auto !important;}.mobui-ep__info{display: flex;flex-direction: column;gap: 8px;min-width: 0;}.mobui-ep__top{display: flex;align-items: center;justify-content: space-between;gap: 8px;margin-bottom: 8px;}.mobui-ep__badges{display: flex;gap: 8px;}.mobui-ep__badges:empty{display: none;}.mobui-ep__date{font: 500 12px/16px var(--mu-sans);color: var(--mu-text-3);white-space: nowrap;display: flex;align-items: center;gap: 8px;min-width: 0;overflow: hidden;}.mobui-ep__badges{flex-shrink: 0;align-items: center;}.mobui-ep__title{font: 500 16px/20px var(--mu-sans);color: #fff;}.mobui-ep__descr{font: 400 12px/16px var(--mu-sans);color: var(--mu-text-2);}.mobui-ep--list .online-prestige.mobui-ep{flex-direction: row !important;align-items: flex-start;gap: 16px;margin: -8px !important;padding: 8px !important;border-radius: 16px !important;-webkit-tap-highlight-color: transparent;transition: background 0.15s;}.mobui-ep--list .online-prestige.mobui-ep:active{background: rgba(255,255,255,0.08) !important;}body.mobui-onl .mobui-ep--list .mobui-ep .online-prestige__img{width: 96px !important;height: 96px !important;aspect-ratio: 1 / 1;border-radius: 12px;}body.mobui-onl .mobui-ep--list .mobui-ep .online-prestige__img>img{border-radius: 12px;}.mobui-ep--list .mobui-ep__tags{inset: 6px;}.mobui-ep--list .mobui-ep__tags .mobui-badge{padding: 2px 4px;border-radius: 6px;font-size: 9px;line-height: 11px;}.mobui-ep--list .mobui-ep__top{margin-bottom: 0;}.mobui-ep--list .mobui-ep__info{gap: 4px;padding-top: 2px;}.mobui-ep--list .mobui-ep__descr{display: -webkit-box;-webkit-line-clamp: 2;-webkit-box-orient: vertical;overflow: hidden;}body.mobui-onl .mobui-ep--list .mobui-ep .online-prestige__timeline{left: 6px;right: 6px;bottom: 4px;}body.mobui .mobui-select--pick .selectbox-item{position: relative;padding-right: 48px !important;}body.mobui .mobui-select--pick .selectbox-item.selected::after,body.mobui .mobui-select--pick .selectbox-item.picked::after{display: none !important;}body.mobui .mobui-select--pick .selectbox-item__title{display: flex !important;align-items: center;gap: 8px;}.mobui-select__q{flex-shrink: 0;}.mobui-select__check{position: absolute;right: 16px;top: 50%;width: 20px;height: 20px;margin-top: -10px;display: none;color: var(--mu-dark);}.mobui-select__check svg{width: 20px;height: 20px;display: block;}body.mobui .mobui-select--pick .selectbox-item.selected{background: #fff !important;border-color: #fff;}body.mobui .mobui-select--pick .selectbox-item.selected .selectbox-item__title{color: var(--mu-dark) !important;}body.mobui .mobui-select--pick .selectbox-item.selected .selectbox-item__subtitle{color: rgba(41,41,41,0.64) !important;}body.mobui .mobui-select--pick .selectbox-item.selected .mobui-select__q{color: var(--mu-dark);border-color: rgba(41,41,41,0.16);background: rgba(41,41,41,0.08);}body.mobui .mobui-select--pick .selectbox-item.selected .mobui-select__check{display: block;}body.mobui .mobui-select--pick .selectbox-item.selected .mobui-dot{display: none;}.mobui-select--pick .mobui-dot{right: 23px;}.mobui-dot{position: absolute;right: 12px;top: 50%;width: 6px;height: 6px;margin-top: -3px;border-radius: 50%;background: #5ee07f;}.mobui-off .mobui-dot{background: rgba(255,255,255,0.24);}.mobui-off .selectbox-item__title{color: var(--mu-text-2) !important;}body.mobui-onl .mobui-ep .online-prestige__timeline,body.mobui-onl .mobui-ep .online-prestige__viewed{display: none !important;}.mobui-ep__state{display: flex;align-items: center;gap: 12px;}.mobui-ep__state:empty{display: none;}.mobui-ep__bar{flex: 1;min-width: 0;height: 4px;border-radius: 4px;background: rgba(255,255,255,0.24);overflow: hidden;}.mobui-ep__bar>div{height: 100%;background: #fff;border-radius: 4px;}.mobui-ep__left{flex-shrink: 0;font: 500 12px/16px var(--mu-sans);color: var(--mu-text-3);}.mobui-ep__seen{display: inline-flex;align-items: center;gap: 6px;font: 500 12px/16px var(--mu-sans);color: var(--mu-text-2);}.mobui-ep__seen svg{width: 14px;height: 14px;}.mobui-ep--seen .online-prestige__img>img{opacity: 0.56;}body.mobui-onl .mobui-ep .online-prestige__timeline:not(.mobui-started){display: none;}.mobui-ep .mobui-badge,.mobui-ep .mobui-rating{padding: 3px 4px;gap: 2px;border-radius: 6px;border: 1px solid rgba(255,255,255,0.08);background: rgba(41,41,41,0.32);font: 500 10px/12px var(--mu-mono);text-transform: uppercase;}.mobui-ep .mobui-rating svg{width: 10px;height: 10px;}.mobui-ep__tags .mobui-badge{font-weight: 700;}.mobui-ep__badges{gap: 4px;}.mobui-ep__date{font: 500 12px/14px var(--mu-sans);color: rgba(255,255,255,0.48);}.mobui-ep__top{margin-bottom: 0;}.mobui-ep__head{display: flex;align-items: flex-start;justify-content: space-between;gap: 8px;min-width: 0;}.mobui-ep__title{font: 500 14px/16px var(--mu-sans);color: #fff;min-width: 0;overflow: hidden;white-space: nowrap;text-overflow: ellipsis;}.mobui-ep__descr{font: 400 12px/16px var(--mu-sans);color: rgba(255,255,255,0.64);display: -webkit-box;-webkit-line-clamp: 2;-webkit-box-orient: vertical;overflow: hidden;}.mobui-ep__seen{display: none;flex-shrink: 0;align-items: center;gap: 8px;font: 700 10px/12px var(--mu-mono);letter-spacing: 0.5px;text-transform: uppercase;color: #fff;}.mobui-ep__seen svg{width: 16px;height: 16px;}.mobui-ep--seen .mobui-ep__seen{display: flex;}.mobui-ep__bar{height: 2px;background: rgba(255,255,255,0.24);}body.mobui-onl .mobui-ep--list .online-prestige.mobui-ep{align-items: center !important;gap: 12px !important;margin: 0 !important;padding: 0 12px 0 0 !important;border-radius: 8px !important;border: 1px solid rgba(255,255,255,0.08) !important;background: rgba(41,41,41,0.32) !important;-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);}body.mobui-onl .mobui-ep--list .online-prestige.mobui-ep:active{background: rgba(255,255,255,0.08) !important;}body.mobui-onl .mobui-ep--list .online-prestige.mobui-ep.mobui-ep--seen{border-color: transparent !important;background: none !important;-webkit-backdrop-filter: none;backdrop-filter: none;}.mobui-ep--seen .online-prestige__img>img{opacity: 0.5 !important;}body.mobui-onl .mobui-ep--list .mobui-ep .online-prestige__img{width: 110px !important;height: 110px !important;border-radius: 7px 0 0 7px;}body.mobui-onl .mobui-ep--list .mobui-ep .online-prestige__img>img{border-radius: 7px 0 0 7px;}body.mobui-onl .mobui-ep--list .mobui-ep--seen .online-prestige__img,body.mobui-onl .mobui-ep--list .mobui-ep--seen .online-prestige__img>img{border-radius: 8px;}.mobui-ep--list .mobui-ep__tags{inset: 8px;}.mobui-ep--list .mobui-ep__tags .mobui-badge{padding: 3px 4px;border-radius: 6px;font-size: 10px;line-height: 12px;}.mobui-ep--list .mobui-ep__info{gap: 8px;padding: 0;justify-content: center;}.mobui-ep--list .mobui-ep__state{margin-top: 0;}.mobui-ep--list .mobui-ep__left{display: none;}.mobui-ep--list .mobui-ep__date .mobui-sep,.mobui-ep--list .mobui-ep__date .mobui-sep + span{display: none;}.mobui-online__cover{margin: 0;}.mobui-online__poster,.mobui-online__poster::before,.mobui-online__poster::after{border-radius: 16px;}.mobui-online__poster{height: 220px;}.mobui-online__ctl,.mobui-online__pick b{font-family: var(--mu-sans) !important;font-weight: 500;}.mobui-online__ctl .mobui-online__q{font-family: var(--mu-mono);}.mobui-online__row--pick .mobui-online__season{flex: 0 0 140px;}.mobui-online__row--pick .mobui-online__voice{flex: 1 1 auto;}body.mobui-onl .mobui-ep--list .online-prestige.mobui-ep,body.mobui-onl .mobui-ep--list .online-prestige.mobui-ep:active,body.mobui-onl .mobui-ep--list .online-prestige.mobui-ep.mobui-press{border-color: transparent !important;background: none !important;-webkit-backdrop-filter: none;backdrop-filter: none;}body.mobui-onl .mobui-ep--list .mobui-ep .online-prestige__img,body.mobui-onl .mobui-ep--list .mobui-ep .online-prestige__img>img{border-radius: 8px;}body.mobui-onl .mobui-ep .online-prestige__img{overflow: visible !important;transition: transform 0.25s ease,box-shadow 0.25s ease;-webkit-tap-highlight-color: transparent;}body.mobui-onl .mobui-ep .online-prestige__img>img{position: relative;z-index: 0;}body.mobui-onl .mobui-ep.mobui-press .online-prestige__img{transform: scale(1.04);box-shadow: 0 8px 16px rgba(0,0,0,0.48);z-index: 2;}body.mobui-onl .online-prestige.mobui-ep{-webkit-tap-highlight-color: transparent;-webkit-touch-callout: none;-webkit-user-select: none;user-select: none;}.mobui-ep__tbot{display: flex;flex-direction: column;align-items: flex-start;gap: 16px;align-self: stretch;}.mobui-ep__ibar{display: none;}.mobui-ep--grid .mobui-ep__tags{inset: 16px 16px 16px;}.mobui-ep--grid .mobui-ep--started .mobui-ep__tags{bottom: 8px;}.mobui-ep--grid .mobui-ep__ibar{align-self: stretch;height: 6px;box-sizing: border-box;border-radius: 4px;border: 1px solid rgba(255,255,255,0.08);background: rgba(255,255,255,0.24);-webkit-backdrop-filter: blur(8px);backdrop-filter: blur(8px);overflow: hidden;}.mobui-ep--grid .mobui-ep__ibar>div{height: 100%;margin: -1px 0 0 -1px;background: #fff;border-radius: 4px;}.mobui-ep--grid .mobui-ep__state{display: none;}body.mobui-onl .mobui-ep--grid .online-prestige.mobui-ep{gap: 16px !important;}body.mobui-onl .mobui-ep--grid .mobui-ep .online-prestige__img{height: 208px !important;aspect-ratio: auto;border-radius: 16px;}body.mobui-onl .mobui-ep--grid .mobui-ep .online-prestige__img>img{border-radius: 16px;}.mobui-ep--grid .mobui-ep--seen .online-prestige__img{opacity: 0.5;}.mobui-ep--grid .mobui-ep--seen .online-prestige__img>img{opacity: 1 !important;}.mobui-ep--grid .mobui-ep .mobui-badge,.mobui-ep--grid .mobui-ep .mobui-rating{padding: 4px 6px;gap: 4px;border-radius: 8px;font: 500 12px/14px var(--mu-mono);}.mobui-ep--grid .mobui-ep .mobui-rating svg{width: 12px;height: 12px;}.mobui-ep--grid .mobui-ep__tags .mobui-badge{font-weight: 500;}.mobui-ep--grid .mobui-ep__badges{gap: 8px;}.mobui-ep--grid .mobui-ep__info{gap: 16px;}.mobui-ep--grid .mobui-ep__date{font: 500 12px/16px var(--mu-sans);}.mobui-ep--grid .mobui-ep__date .mobui-sep,.mobui-ep--grid .mobui-ep__date .mobui-sep + span{display: none;}.mobui-ep--grid .mobui-ep__head + .mobui-ep__descr{margin-top: -8px;}.mobui-ep--grid .mobui-ep__title{font: 500 16px/20px var(--mu-sans);}.mobui-ep--grid .mobui-ep__head{align-items: center;}.mobui-ep--grid .mobui-ep__descr{font: 400 14px/20px var(--mu-sans);-webkit-line-clamp: 3;}body.mobui-onl .mobui-ep.mobui-press .online-prestige__img{box-shadow: 0 6px 16px rgba(0,0,0,0.2);}.mobui-ep--grid .mobui-ep__ibar{position: relative;overflow: visible;}.mobui-ep--grid .mobui-ep__ibar>div{position: absolute;left: -1px;top: -1px;height: 6px;margin: 0;}body.mobui .mobui-select--pick .selectbox-item.selected .mobui-dot{display: block;right: 48px;}body.mobui-onl .scroll__body.mobui-onl-wait>*{visibility: hidden !important;}body.mobui-onl .scroll__body.mobui-onl-in>*{animation: mobui-onl-in 0.3s ease both;}@keyframes mobui-onl-in{from{opacity: 0;}to{opacity: 1;}}body.mobui-onl .explorer__files-body{position: relative;}.mobui-skel{position: absolute;top: 0;left: 16px;right: 16px;z-index: 3;display: flex;flex-direction: column;gap: 16px;pointer-events: none;}.mobui-skel__row{display: flex;gap: 8px;}.mobui-skel__b{height: 16px;border-radius: 8px;background: linear-gradient(90deg,rgba(255,255,255,0.06) 0%,rgba(255,255,255,0.12) 50%,rgba(255,255,255,0.06) 100%);background-size: 200% 100%;animation: mobui-skel 1.4s ease-in-out infinite;}@keyframes mobui-skel{from{background-position: 100% 0;}to{background-position: -100% 0;}}.mobui-skel__cover{height: 220px;border-radius: 16px;}.mobui-skel__title{height: 32px;width: 60%;margin-top: 8px;}.mobui-skel__sm{height: 14px;margin-top: -4px;}.mobui-skel__rate{flex: 1;height: 56px;border-radius: 12px;}.mobui-skel__ctl{height: 40px;width: 96px;border-radius: 12px;}.mobui-skel__pick{height: 50px;border-radius: 12px;}.mobui-skel__season{flex: 0 0 140px;}.mobui-skel__grow{flex: 1;width: auto;}.mobui-skel__w40{width: 40%;}.mobui-skel__w60{width: 60%;}.mobui-skel__w70{width: 70%;}.mobui-skel__w90{width: 90%;}.mobui-skel__ep{display: flex;flex-direction: column;gap: 12px;margin-top: 8px;}.mobui-skel__frame{height: 208px;border-radius: 16px;}.mobui-skel__ep--list{flex-direction: row;gap: 12px;align-items: center;}.mobui-skel__thumb{width: 110px;height: 110px;flex-shrink: 0;border-radius: 8px;}.mobui-skel__col{flex: 1;display: flex;flex-direction: column;gap: 8px;}.mobui-skel__col .mobui-skel__b{height: 12px;}.mobui-online__trailer .mobui-online__play{display: none;z-index: 2;}.mobui-online__trailer.idle .mobui-online__play{display: flex;}.mobui-online__trailer .mobui-online__sound{display: none;z-index: 2;}.mobui-online__trailer.playing .mobui-online__sound{display: flex;}.mobui-online__trailer.playing .mobui-online__play{display: none;}.mobui-online__trailer .mobui-online__play i{display: none;}.mobui-online__trailer.idle .mobui-online__ico-play,.mobui-online__trailer.paused .mobui-online__ico-play,.mobui-online__trailer.flash .mobui-online__ico-pause{display: flex;}.mobui-online__trailer.paused .mobui-online__play,.mobui-online__trailer.flash .mobui-online__play{display: flex;}.mobui-online__trailer.flash .mobui-online__play{animation: mobui-flash 0.7s ease forwards;}.mobui-online__play i svg{width: 16px;height: 16px;}.mobui-online__ico-play svg{width: 12px;height: 18px;margin-left: 3px;}.mobui-online__play path{fill: #fff;}@keyframes mobui-flash{0%{opacity: 1;}60%{opacity: 1;}100%{opacity: 0;}}.mobui-online__trailer{isolation: isolate;-webkit-transform: translateZ(0);transform: translateZ(0);-webkit-clip-path: inset(0);clip-path: inset(0);-webkit-mask-image: -webkit-radial-gradient(white,black);}.mobui-online__trailer::after{content: '';position: absolute;inset: 0;z-index: 1;background: rgba(0,0,0,0.48);opacity: 0;transition: opacity 0.2s;pointer-events: none;}.mobui-online__trailer.paused::after{opacity: 1;}.mobui-online__trailer .mobui-online__play{width: 56px;height: 56px;margin: -28px 0 0 -28px;}.mobui-online__trailer .mobui-online__ico-pause svg{width: 20px;height: 20px;}.mobui-online__trailer .mobui-online__ico-play svg{width: 14px;height: 20px;margin-left: 4px;}.mobui-ep--list .mobui-ep__ibar{display: none !important;}.mobui-ep--list .mobui-ep__tbot{gap: 0;}.mobui-ep--list .mobui-ep__badges{gap: 8px;}.mobui-online__yt{top: 0 !important;height: 100% !important;-webkit-transform: none !important;transform: none !important;}.mobui-tr__ui{position: absolute;inset: 0;z-index: 5;background: rgba(0,0,0,0.4);opacity: 0;pointer-events: none;transition: opacity 0.2s;}.mobui-online__trailer.ui .mobui-tr__ui{opacity: 1;pointer-events: auto;}.mobui-tr__btn{position: absolute;display: flex;align-items: center;justify-content: center;border-radius: 50%;border: 1px solid rgba(255,255,255,0.16);background: rgba(41,41,41,0.48);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);cursor: pointer;-webkit-tap-highlight-color: transparent;}.mobui-tr__btn:active{background: rgba(255,255,255,0.16);}.mobui-tr__toggle{left: 50%;top: 50%;width: 56px;height: 56px;margin: -28px 0 0 -28px;}.mobui-tr__sound{right: 12px;bottom: 12px;width: 36px;height: 36px;}.mobui-tr__btn svg{width: 16px;height: 16px;}.mobui-tr__btn path{fill: #fff;}.mobui-tr__sound path{fill: none;}.mobui-tr__toggle i{display: none;}.mobui-online__trailer.paused .mobui-tr__i-play,.mobui-online__trailer:not(.paused) .mobui-tr__i-pause{display: flex;}.mobui-tr__i-play svg{width: 14px;height: 20px;margin-left: 4px;}.mobui-tr__i-pause svg{width: 20px;height: 20px;}.mobui-tr__sound svg + svg,.mobui-online__trailer.sound .mobui-tr__sound svg:first-child{display: none;}.mobui-online__trailer.sound .mobui-tr__sound svg + svg{display: block;}.mobui-online__trailer.playing:not(.ui) .mobui-tr__ui{opacity: 1;background: none;pointer-events: none;}.mobui-online__trailer.playing:not(.ui) .mobui-tr__toggle{display: none;}.mobui-online__trailer.playing:not(.ui) .mobui-tr__sound{pointer-events: auto;}.mobui-online__trailer::after{display: none !important;}.mobui-tr__ui{background: rgba(0,0,0,0.36);}.mobui-tr__toggle{width: 64px;height: 64px;margin: -32px 0 0 -32px;border: 0;background: none;-webkit-backdrop-filter: none;backdrop-filter: none;filter: drop-shadow(0 2px 8px rgba(0,0,0,0.48));}.mobui-tr__toggle:active{background: rgba(255,255,255,0.12);}.mobui-tr__i-play svg{width: 26px;height: 34px;margin-left: 6px;}.mobui-tr__i-pause svg{width: 36px;height: 36px;}.mobui-tr__bar{position: absolute;left: 12px;right: 4px;bottom: 10px;display: flex;align-items: center;gap: 4px;}.mobui-tr__time{flex: 1;font: 500 12px/14px var(--mu-sans);color: #fff;text-shadow: 0 1px 4px rgba(0,0,0,0.6);}.mobui-tr__bar .mobui-tr__btn{position: static;width: 36px;height: 36px;margin: 0;border: 0;background: none;-webkit-backdrop-filter: none;backdrop-filter: none;filter: drop-shadow(0 1px 4px rgba(0,0,0,0.6));}.mobui-tr__bar .mobui-tr__btn svg{width: 20px;height: 20px;}.mobui-tr__full path{fill: none;}.mobui-tr__line{position: absolute;left: 0;right: 0;bottom: 0;height: 3px;background: rgba(255,255,255,0.24);}.mobui-tr__line>div{height: 100%;width: 0;background: #fff;}.mobui-online__trailer.playing:not(.ui) .mobui-tr__ui{opacity: 0;pointer-events: none;}.mobui-online__trailer.playing:not(.ui) .mobui-tr__sound{pointer-events: none;}.mobui-tr__line{z-index: 6;height: 2px;}.mobui-online__trailer:not(.playing) .mobui-tr__line{opacity: 0;}.mobui-tr__ui{background: linear-gradient(180deg,rgba(0,0,0,0) 55%,rgba(0,0,0,0.56) 100%) !important;}.mobui-online__trailer.paused .mobui-tr__ui{opacity: 1;pointer-events: auto;}.mobui-tr__bar{left: 4px;right: 4px;bottom: 6px;gap: 0;}.mobui-tr__bar .mobui-tr__btn{width: 40px;height: 40px;}.mobui-tr__bar .mobui-tr__btn svg{width: 18px;height: 18px;}.mobui-tr__bar .mobui-tr__i-play svg{width: 12px;height: 16px;margin-left: 2px;}.mobui-tr__bar .mobui-tr__i-pause svg{width: 18px;height: 18px;}.mobui-tr__toggle{position: static !important;margin: 0 !important;}.mobui-tr__time{flex: 1;padding-left: 2px;}.mobui-ep__tbot{margin-top: auto;}.mobui-online__trailer.paused .mobui-online__poster-img{opacity: 1 !important;transition: none;}.mobui-online__yt{z-index: 0;}.mobui-online__poster-img{z-index: 2;-webkit-transform: translateZ(0);transform: translateZ(0);will-change: opacity;}.mobui-tr__ui{-webkit-transform: translateZ(0);transform: translateZ(0);}.mobui-tr__line{-webkit-transform: translateZ(0);transform: translateZ(0);}.mobui-online__more{padding: 7px 10px 7px 12px;gap: 6px;}.mobui-online__trailer::before{content: '';position: absolute;left: 50%;top: 50%;width: 28px;height: 28px;margin: -14px 0 0 -14px;z-index: 3;border-radius: 50%;border: 2px solid rgba(255,255,255,0.24);border-top-color: #fff;animation: mobui-spin 0.8s linear infinite;pointer-events: none;}.mobui-online__trailer.playing::before,.mobui-online__trailer.idle::before,.mobui-online__trailer.paused::before{display: none;}@keyframes mobui-spin{to{transform: rotate(360deg);}}.mobui-online__trailer.resuming .mobui-online__poster-img{opacity: 1 !important;transition: none;}.mobui-online__trailer.resuming::before{display: block !important;}.mobui-online__people,.mobui-online__crew{flex-direction: column;gap: 8px;overflow: visible;margin: 0;padding: 0;}.mobui-online__label{font: 500 12px/14px var(--mu-mono);color: var(--mu-text-3);}.mobui-online__strip{display: flex;gap: 8px;margin: 0 -16px;padding: 0 16px;overflow-x: auto;-webkit-overflow-scrolling: touch;scrollbar-width: none;}.mobui-online__strip::-webkit-scrollbar{display: none;}body.mobui-onl .mobui-related{order: 100000;margin: 16px -16px 0;padding-bottom: 0;width: auto;}body.mobui-onl .mobui-related .items-line__head{padding: 0 16px;}body.mobui-onl .mobui-related .scroll__content{overflow-x: auto;overflow-y: hidden;-webkit-overflow-scrolling: touch;scrollbar-width: none;}body.mobui-onl .mobui-related .scroll__content::-webkit-scrollbar{display: none;}body.mobui-onl .mobui-related .scroll__body{padding: 0 16px !important;flex-direction: row !important;gap: 16px !important;}.mobui-online__sep{height: 1px;flex: none;background: rgba(255,255,255,0.2);}.mobui-ep__tags{align-items: stretch;}.mobui-ep__ttop{display: flex;align-items: center;justify-content: space-between;gap: 8px;}.mobui-ep__eye{display: none;margin-left: auto;line-height: 0;}.mobui-ep__eye svg{width: 16px;height: 16px;}.mobui-ep--grid:not(.mobui-ep--movie) .mobui-ep__eye svg{width: 24px;height: 24px;}.mobui-ep__trow{display: flex;align-items: center;justify-content: space-between;gap: 8px;align-self: stretch;}.mobui-ep__tbot{align-items: stretch !important;}.mobui-ep__pct:empty{display: none !important;}.mobui-ep__trow .mobui-ep__time:only-child,.mobui-ep__pct[style*=\"none\"] + .mobui-ep__time{margin-right: auto;}body.mobui-onl .explorer__files-body .scroll__body.mobui-ep--grid.mobui-ep--movie{display: grid !important;grid-template-columns: minmax(0,1fr) minmax(0,1fr);column-gap: 16px;row-gap: 16px;}body.mobui-onl .scroll__body.mobui-ep--grid.mobui-ep--movie>*:not(.online-prestige){grid-column: 1 / -1;}body.mobui-onl .scroll__body.mobui-ep--grid.mobui-ep--movie>.mobui-online{margin-bottom: 8px;}body.mobui-onl .mobui-ep--grid.mobui-ep--movie .online-prestige.mobui-ep{gap: 12px !important;min-width: 0;}body.mobui-onl .mobui-ep--grid.mobui-ep--movie .mobui-ep .online-prestige__img{height: 100px !important;border-radius: 8px;}body.mobui-onl .mobui-ep--grid.mobui-ep--movie .mobui-ep .online-prestige__img>img{border-radius: 8px;}.mobui-ep--grid.mobui-ep--movie .mobui-ep__tags{inset: 8px;}.mobui-ep--grid.mobui-ep--movie .mobui-ep--started .mobui-ep__tags{bottom: 8px;}.mobui-ep--grid.mobui-ep--movie .mobui-ep__tbot{gap: 8px;}.mobui-ep--grid.mobui-ep--movie .mobui-ep__ibar,.mobui-ep--grid.mobui-ep--movie .mobui-ep__ibar>div{height: 4px;}.mobui-ep--grid.mobui-ep--movie .mobui-ep__info{gap: 12px;min-width: 0;}.mobui-ep--grid.mobui-ep--movie .mobui-ep__head + .mobui-ep__descr{margin-top: -4px;}.mobui-ep--grid.mobui-ep--movie .mobui-ep__title{white-space: nowrap;overflow: hidden;text-overflow: ellipsis;}.mobui-ep--grid.mobui-ep--movie .mobui-ep__descr{font: 500 12px/16px var(--mu-sans);color: rgba(255,255,255,0.48);-webkit-line-clamp: 2;}.mobui-ep--list.mobui-ep--movie .mobui-ep__title{font: 500 16px/20px var(--mu-sans);white-space: normal;}body.mobui-onl .mobui-ep--list .online-prestige.mobui-ep{border-color: transparent !important;background: none !important;-webkit-backdrop-filter: none;backdrop-filter: none;padding: 0 !important;}body.mobui-onl .mobui-ep--list .online-prestige.mobui-ep:active{background: rgba(255,255,255,0.08) !important;}body.mobui-onl .mobui-ep--list .mobui-ep .online-prestige__img,body.mobui-onl .mobui-ep--list .mobui-ep .online-prestige__img>img{border-radius: 8px;}body.mobui-onl .mobui-ep--list .online-prestige.mobui-ep{gap: 16px !important;}.mobui-online__sep{background: rgba(255,255,255,0.08);margin: 8px 0 0;}body.mobui-onl .scroll__body.mobui-onl-wait>.mobui-online{visibility: visible !important;opacity: 0;pointer-events: none;}.mobui-ep--list .mobui-ep__info{flex: 1 1 auto;min-width: 0;align-self: stretch;}.mobui-ep--movie .mobui-ep__title{white-space: normal !important;display: -webkit-box;-webkit-line-clamp: 2;-webkit-box-orient: vertical;overflow: hidden;word-break: break-word;}body.mobui .mobui-settings-own .settings-param-title{position: relative;margin-top: 12px !important;padding-top: 20px !important;padding-bottom: 4px !important;}body.mobui .mobui-settings-own .settings-param-title::before{content: '';position: absolute;left: 16px;right: 16px;top: 0;height: 1px;background: rgba(255,255,255,0.08);}body.mobui-uaf .uakino-online{background: none !important;}body.mobui-uaf .uakino-online__head,body.mobui-uaf .uakino-online__filters:not(.uakino-online__actions),body.mobui-uaf .uakino-online__tabs,body.mobui-uaf .uakino-online__thumb,body.mobui-uaf .uakino-online__title,body.mobui-uaf .uakino-online__info,body.mobui-uaf .uakino-online__timeline,body.mobui-uaf .uakino-online__viewed,body.mobui-uaf .mobui-uaf-raw{display: none !important;}body.mobui-uaf .uakino-online__body{display: flex !important;flex-direction: column;gap: 24px;padding: 0 16px calc(112px + var(--mu-safe-bottom)) !important;}body.mobui-uaf .uakino-online__list{display: contents !important;}body.mobui-uaf .uakino-online__item{width: auto !important;margin: 0 !important;transform: none !important;}body.mobui-uaf .uakino-online__item.focus .uakino-online__thumb{box-shadow: none !important;}body.mobui-uaf .uakino-online__body.mobui-ep--grid.mobui-ep--movie{display: grid !important;grid-template-columns: minmax(0,1fr) minmax(0,1fr);column-gap: 16px;row-gap: 16px;}body.mobui-uaf .uakino-online__body.mobui-ep--grid.mobui-ep--movie>*:not(.uakino-online__list){grid-column: 1 / -1;}body.mobui-uaf .uakino-online__body.mobui-ep--grid.mobui-ep--movie>.mobui-online{margin-bottom: 8px;}body.mobui-uaf .uakino-online__body.mobui-onl-wait>*{visibility: hidden !important;}body.mobui-uaf .uakino-online__body.mobui-onl-wait>.mobui-online{visibility: visible !important;opacity: 0;pointer-events: none;}body.mobui-uaf .uakino-online__body.mobui-onl-in>*{animation: mobui-onl-in 0.3s ease both;}body.mobui-uaf .uakino-online .scroll__body{position: relative;}body.mobui-uaf .uakino-online__empty{padding: 24px 0;font: 400 14px/20px var(--mu-sans);color: var(--mu-text-2);text-align: center;}body.mobui-uaf .uakino-online__login .uakino-online__filter,body.mobui-uaf .uakino-online__actions .uakino-online__filter{display: inline-flex;padding: 10px 16px;margin: 0 8px 8px 0;border-radius: 12px;background: rgba(255,255,255,0.08);border: 1px solid rgba(255,255,255,0.08);font: 500 14px/20px var(--mu-sans);color: #fff;transform: none !important;}.mobui-online__row--one>*{flex: 1 1 auto !important;max-width: none !important;width: 100% !important;}html.mobui-player-black,html.mobui-player-black body,body.mobui-player-open{background: #000 !important;background-color: #000 !important;}body.mobui-player-open .mobui-bg,body.mobui-player-open>.background{visibility: hidden !important;}";

    /* ------------------------------------------------------------------ */
    /* Утилиты                                                             */
    /* ------------------------------------------------------------------ */

    var I18N = {
        ru: { o_season: 'Сезон', tap: 'Тап по карточке', tap_descr: 'Фильмы и сериалы на главной, в поиске и подборках', tap_watch: 'Как «Смотреть»', tap_card: 'Страница фильма Lampa', s_home: 'Главная', s_online: 'Онлайн', s_tests: 'Для тестов', watch_act: 'Кнопка «Смотреть»', watch_act_descr: 'Что открывается по нажатию на главной', w_online: 'Онлайн', w_uafresh: 'UAFresh', w_torrents: 'Торренты', movie: 'Фильм', series: 'Сериал', watch: 'Смотреть', more: 'Ещё', edit_menu: 'Редактировать меню', reset: 'Сбросить', done: 'Готово', notifications: 'Уведомления', search_placeholder: 'Фильмы, сериалы, люди', profile: 'Профиль', profile_name: 'Имя в меню', profile_name_descr: 'Отображается в шапке бокового меню', translucent: 'Прозрачный статус-бар (эксперимент)', translucent_descr: 'В приложении с экрана «Домой» работает нестабильно. Применяется после перезапуска', diag: 'Диагностика экрана', diag_descr: 'Показывает размеры окна. Тап по блоку — обновить', fill: 'Тест: сплошной фон', fill_descr: 'Заливает фон ярким цветом. Если затемнение сверху остаётся — его рисует iOS', clear: 'Тест: прозрачный фон страницы', clear_descr: 'Убирает цвет фона страницы, из которого iOS рисует затемнение сверху', quality: 'Качество на постерах', quality_descr: 'Alloha, затем торренты (JacRed)', alloha: 'Токен Alloha', alloha_descr: 'Необязательно: публичные токены уже встроены. Свой токен будет использоваться первым', feed_movie: 'Вышел в качестве', feed_series: 'Новый сериал в качестве', feed_episode: 'Новая серия', feed_episodes: 'Новые серии', feed_many: 'Новых уведомлений', feed_empty: 'Пока ничего нового', feed_continue: 'Продолжить', role_actor: 'Актёр', role_actress: 'Актриса', role_director: 'Режиссёр', role_producer: 'Продюсер', role_writer: 'Сценарист', less: 'Свернуть', o_reversed: 'Обратный', o_original: 'Прямой', o_seen: 'Просмотрено', o_budget: 'Бюджет', o_revenue: 'Сборы', o_cast: 'В ролях', o_related: 'Похожие фильмы', o_related_tv: 'Похожие сериалы', o_details: 'Подробнее', o_continue: 'Продолжить', fav_added: 'Добавлено в закладки', tl: 'Язык трейлера', tl_descr: 'На каком языке искать трейлер в онлайне. Если на нём нет — английский', tl_auto: 'Как в интерфейсе', rates: 'Рейтинги в онлайне', rates_descr: 'Какие показывать, не больше 4', rates_max: 'Не больше 4 рейтингов', rate_rtu: 'Rotten Tomatoes (зрители)', rate_kp: 'Кинопоиск', fav_removed: 'Удалено из закладок', o_left: 'осталось {n}', o_h: ' ч', o_director: 'Режиссёр', o_creator: 'Создатели', omdb: 'Ключ OMDb', omdb_descr: 'Необязательно: IMDb и Rotten Tomatoes уже берутся из Trakt. Запасной источник, бесплатный ключ: omdbapi.com', kpkey: 'Ключ Kinopoisk API', kpkey_descr: 'Необязательно: Кинопоиск уже берётся из Alloha. Запасной источник, бесплатный ключ: kinopoiskapiunofficial.tech', o_grid: 'Сетка', o_list: 'Список', o_voice: 'Озвучка', o_source: 'Источник', o_min: ' мин', o_episodes: 'Серий: {n}', o_watched: 'Просмотрено {a} из {b} • осталось {c}', full_logo: 'Цветной логотип на странице', full_logo_descr: 'Вместо текстового названия на странице фильма', hide_tagline: 'Скрывать слоган', hide_tagline_descr: 'Убирает строку со слоганом под названием на странице фильма', logo_size: 'Размер логотипа', logo_size_descr: 'Логотип на карточках главной, на странице онлайна и на странице фильма', logo_xs: 'Очень маленький', logo_s: 'Меньше', logo_m: 'Обычный', logo_l: 'Больше', logo_xl: 'Очень большой', o_trailer: 'Трейлер в онлайне', o_trailer_descr: 'Вместо кадра с логотипом наверху страницы онлайна — трейлер с YouTube' }
    };

    function lang() {
        return 'ru';
    }

    function t(key) {
        return I18N.ru[key] || key;
    }

    function icon(name) {
        return ICONS[name] || '';
    }

    function esc(str) {
        return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    function translateObj(str) {
        if (str && typeof str === 'object') {
            var code = Lampa.Storage.get('language', 'ru');
            if (str[code]) return str[code];
            if (str.ru) return str.ru;
            for (var k in str) return str[k];
        }
        return str || '';
    }

    function tmdbImg(path, size) {
        if (!path) return '';
        if (/^https?:/.test(path)) return path;
        try {
            return Lampa.Api.sources.tmdb.img(path, size || 'w500');
        } catch (e) {
            return Lampa.TMDB.image('t/p/' + (size || 'w500') + path);
        }
    }

    // Последняя серия, на которой остановились. Lampa.Timeline.watched смотрит только
    // первый сезон, поэтому: 1) берём то, что запомнил онлайн-плагин (сезон и серия);
    // 2) иначе ищем самую позднюю серию с прогрессом по всем сезонам
    function lastEpisode(card) {
        var name = card.original_name || card.original_title || card.name;
        if (!name) return null;

        try {
            var saved = (Lampa.Storage.get('online_watched_last', '{}') || {})[Lampa.Utils.hash(name)];
            if (saved && saved.season && saved.episode) {
                var t = Lampa.Timeline.watchedEpisode(card, saved.season, saved.episode, true) || {};
                return { season: saved.season, episode: saved.episode, percent: t.percent || 0 };
            }
        } catch (e) { }

        var best = null;
        try {
            var seasons = Math.min(card.number_of_seasons || 15, 40);
            for (var s = 1; s <= seasons; s++) {
                for (var e = 1; e <= 40; e++) {
                    var v = Lampa.Timeline.watchedEpisode(card, s, e, true);
                    if (v && v.percent) best = { season: s, episode: e, percent: v.percent };
                }
            }
        } catch (err) { }

        return best;
    }

    function isSeries(card) {
        return !!(card && (card.original_name || card.first_air_date || card.number_of_seasons || card.media_type === 'tv'));
    }

    function isPerson(card) {
        return !!(card && (card.profile_path !== undefined || card.known_for_department) && !card.poster_path);
    }

    function cardYear(card) {
        var d = card.release_date || card.first_air_date || card.release_year || '';
        return (d + '').slice(0, 4);
    }

    function cardGenre(card) {
        try {
            if (card.genres && card.genres.length) return card.genres[0].name || '';
            if (card.genre_ids && card.genre_ids.length) {
                var names = Lampa.Api.sources.tmdb.getGenresNameFromIds(isSeries(card) ? 'tv' : 'movie', card.genre_ids);
                return names[0] || '';
            }
        } catch (e) { }
        return '';
    }

    function hms(sec) {
        sec = Math.max(0, Math.round(sec || 0));
        var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
        return [h, m, s].map(function (n) { return (n < 10 ? '0' : '') + n; }).join(':');
    }

    function cardVote(card) {
        var v = parseFloat(card.vote_average || 0);
        return v > 0 ? (v >= 10 ? '10' : v.toFixed(1)) : '';
    }

    // Только понятные метки: 4K / FHD / HD / SD / CamRip (WEB-DL, BDRip и т.п. не показываем)
    function normQuality(q) {
        q = typeof q === 'string' ? q : '';
        if (!q) return '';
        if (/\b(cam|camrip|ts|telesync|tc|hdcam|hdts)\b/i.test(q)) return 'CamRip';
        if (/2160|4k|uhd/i.test(q)) return '4K';
        if (/1080|fhd|full\s*hd/i.test(q)) return 'FHD';
        if (/720|\bhd\b/i.test(q)) return 'HD';
        if (/480|576|\bsd\b/i.test(q)) return 'SD';
        return '';
    }

    function cardQuality(card) {
        return normQuality(card.release_quality || card.quality || '');
    }

    function badge(text, cls) {
        return '<div class="mobui-badge' + (cls ? ' ' + cls : '') + '">' + esc(text) + '</div>';
    }

    function pad2(n) { return (n < 10 ? '0' : '') + n; }

    // 63 → «01:03:00»: часы явно, чтобы час не читался как минута
    function fmtClock(mins) {
        return pad2(Math.floor(mins / 60)) + ':' + pad2(mins % 60) + ':00';
    }

    // 53 → «53 мин», 63 → «1 ч 3 мин»
    function fmtDur(mins) {
        var h = Math.floor(mins / 60), m = mins % 60;
        if (!h) return m + t('o_min');
        return h + t('o_h') + (m ? ' ' + m + t('o_min') : '');
    }

    // «2025-01-09» → «9 января 2025»
    function fmtDate(iso) {
        try {
            return new Date(iso + 'T00:00:00').toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).replace(/\s*г\.?$/, '');
        } catch (e) { return iso; }
    }

    // «Phantom ~ 2160p», «ZetflixDB - 1080p» → имя и бейдж качества
    // Что на самом деле прокручивается: в зависимости от версии Lampa и режима это .scroll или .scroll__content
    function scrollerOf(el) {
        var n = el && el.parentElement;
        while (n && n !== document.body) {
            var oy = getComputedStyle(n).overflowY;
            if ((oy === 'auto' || oy === 'scroll') && n.scrollHeight > n.clientHeight + 1) return n;
            n = n.parentElement;
        }
        var c = el && el.closest && (el.closest('.scroll') || el.closest('.scroll__content'));
        return c || null;
    }

    function srcParse(title) {
        // Lampac пишет некоторые названия с тегами: «Pid<s>T</s>or»
        title = String(title || '').replace(/<[^>]*>/g, '');
        var m = String(title || '').match(/^(.*?)\s*[~\-–—]\s*(\d{3,4})p?\s*$/i);
        if (!m) return { name: String(title || ''), q: '' };
        var n = parseInt(m[2], 10);
        return { name: m[1], q: n >= 2160 ? '4K' : n >= 1080 ? 'FHD' : n >= 720 ? 'HD' : 'SD' };
    }

    // «Дубляж [Rus, WinMedia, 4K, SDR]» → «Дубляж (WinMedia)»: из скобок убираем язык и техданные
    // Просмотрено ли: Lampac ставит свою отметку «просмотрено» сразу при запуске серии,
    // поэтому опираемся на шкалу Lampa: «просмотрено» — от 90%, иначе это начатая серия с процентом.
    // Отметка без шкалы (поставили вручную) — тоже «просмотрено»
    function epState(el) {
        var bar = el.find('.online-prestige__timeline .time-line > div').first();
        var pct = bar.length ? parseFloat(bar[0].style.width) || 0 : 0;
        var mark = el.find('.online-prestige__viewed').length > 0;
        return { pct: pct, seen: pct >= 90 || (mark && pct <= 0) };
    }

    function voiceName(title) {
        title = String(title || '').trim();
        var m = title.match(/^(.*?)\s*\[(.*)\]\s*$/);
        if (!m) return title;
        var tech = /^(rus?|ru|ukr?|ua|eng?|en|uk|org|orig|4k|uhd|fhd|hd|sd|sdr|hdr\d*\+?|dv|dolby\s*vision|hevc|avc|h\.?26[45]|x26[45]|\d{3,4}p?|web-?dl|webrip|bdrip|bluray|remux|\d+(\.\d+)?\s*(gb|mb))$/i;
        var rest = m[2].split(/\s*,\s*/).filter(function (x) { return x && !tech.test(x); });
        return (m[1] || title) + (rest.length ? ' (' + rest.join(', ') + ')' : '');
    }

    function rating(vote, big) {
        if (!vote) return '';
        return '<div class="mobui-rating' + (big ? ' mobui-rating--big' : '') + '">' + icon(big ? 'star-16' : 'star-12') + '<span>' + esc(vote) + '</span></div>';
    }

    function metaLine(parts) {
        parts = parts.filter(Boolean);
        return parts.map(function (p) { return '<span>' + esc(p) + '</span>'; }).join('<i class="mobui-sep"></i>');
    }

    function openCard(card, force) {
        Lampa.Activity.push({
            mobui_card: !!force,
            url: '',
            component: 'full',
            id: card.id,
            method: isSeries(card) ? 'tv' : 'movie',
            card: card,
            source: card.source || Lampa.Storage.field('source')
        });
    }

    // «Смотреть»: сразу онлайн-просмотр Lampac (как кнопка «Онлайн» на странице фильма),
    // если онлайн-плагина нет — открываем страницу фильма
    // Кнопки карточки фильма Lampa без самой карточки. Плагины (Lampac, UAFresh и др.) добавляют свои
    // кнопки по событию «full: complite» в разметку страницы фильма. Отдаём им невидимую заготовку
    // с теми же контейнерами — они вставляют туда кнопки с рабочими обработчиками, и мы нажимаем нужную.
    // Список вариантов для настроек запоминаем с настоящих карточек, которые открывает человек
    var CardActions = {
        KEY: 'mobui_watch_opts',
        values: null,
        keyOf: function (b) {
            var cls = b.attr('class') || '';
            var label = $.trim(b.find('span').first().text() || b.text());
            if (/lampac--button/.test(cls)) return 'online';
            if (/view--torrent/.test(cls)) return 'torrents';
            if (/view--trailer/.test(cls)) return 'trailers';
            if (/uakino|ua\s*-?\s*fresh/i.test(cls + ' ' + label)) return 'uafresh';
            return label ? 'btn:' + label.toLowerCase() : '';
        },
        buttons: function (root) {
            var self = this, out = [], seen = {};
            root.find('.full-start__button').not('.cbx-btn').each(function () {
                var b = $(this);
                var k = self.keyOf(b);
                if (!k || seen[k] || /button--(play|reaction|book|options|subscribe)/.test(b.attr('class') || '')) return;
                seen[k] = 1;
                out.push({ key: k, label: $.trim(b.find('span').first().text() || b.text()), el: b });
            });
            return out;
        },
        // запомнить варианты с открытой карточки (для списка в настройках)
        remember: function (root) {
            var list = this.buttons(root);
            if (!list.length) return;
            var saved = Lampa.Storage.get(this.KEY, '{}') || {};
            if (typeof saved === 'string') { try { saved = JSON.parse(saved); } catch (e) { saved = {}; } }
            var changed = false;
            list.forEach(function (b) { if (b.label && saved[b.key] !== b.label) { saved[b.key] = b.label; changed = true; } });
            if (changed) Lampa.Storage.set(this.KEY, saved);
            this.fill();
        },
        // варианты для настройки «Кнопка Смотреть»: объект общий с настройкой, дополняем на месте
        fill: function () {
            if (!this.values) return;
            var saved = Lampa.Storage.get(this.KEY, '{}') || {};
            if (typeof saved === 'string') { try { saved = JSON.parse(saved); } catch (e) { saved = {}; } }
            for (var k in saved) if (!this.values[k] && k !== 'trailers') this.values[k] = saved[k];
        },
        collect: function (card) {
            var root = $('<div class="mobui-ghost-card" style="display:none">' +
                '<div class="full-start-new__buttons full-start__buttons"></div>' +
                '<div class="buttons--container"><div class="full-start__button selector view--torrent"><span>' + esc(Lampa.Lang.translate('title_torrents')) + '</span></div></div>' +
            '</div>');
            var ctrl = Lampa.Controller.enabled && Lampa.Controller.enabled();
            try {
                Lampa.Listener.send('full', {
                    type: 'complite',
                    mobui_ghost: true,
                    data: { movie: card },
                    object: { card: card, method: isSeries(card) ? 'tv' : 'movie', activity: { render: function () { return root; } } }
                });
            } catch (e) { }
            // плагины не должны перехватывать управление пустой заготовкой
            try { if (ctrl && Lampa.Controller.enabled().name !== ctrl.name) Lampa.Controller.toggle(ctrl.name); } catch (e) { }
            return this.buttons(root);
        },
        run: function (card, key) {
            var list = this.collect(card);
            var hit = null;
            list.forEach(function (b) { if (!hit && b.key === key) hit = b; });
            if (!hit) return false;
            if (key === 'torrents') {
                Lampa.Activity.push({
                    url: '',
                    title: Lampa.Lang.translate('title_torrents'),
                    component: 'torrents',
                    search: card.original_title || card.title,
                    search_one: card.title,
                    search_two: card.original_title,
                    movie: card,
                    page: 1
                });
                return true;
            }
            hit.el.trigger('hover:enter');
            return true;
        },
        init: function () {
            var self = this;
            Lampa.Listener.follow('full', function (e) {
                if (e.type !== 'complite' || e.mobui_ghost) return;
                // кнопки плагинов появляются в тот же момент или чуть позже
                setTimeout(function () { try { self.remember($(e.object.activity.render())); } catch (x) { } }, 600);
            });
        }
    };

    // Тап по карточке фильма/сериала: вместо промежуточной страницы Lampa — то же, что «Смотреть».
    // Перехватываем открытие страницы фильма (component: 'full') в одном месте — так работает для
    // карточек на главной, в поиске, в «Похожих», в списках Lampa и у других плагинов
    var TapWatch = {
        on: function () { return Lampa.Storage.get('mobui_tap', 'watch') !== 'card'; },
        init: function () {
            var self = this;
            var push = Lampa.Activity.push;
            Lampa.Activity.push = function (obj) {
                try {
                    if (obj && obj.component === 'full' && !obj.mobui_card && self.on()) {
                        var card = obj.card;
                        if (card && card.id && (card.title || card.name || card.original_title || card.original_name)) {
                            if (!card.source && obj.source) card.source = obj.source;
                            watchOnline(card);
                            return;
                        }
                    }
                } catch (e) { }
                return push.apply(this, arguments);
            };
        }
    };

    function watchOnline(card) {
        var act = Lampa.Storage.get('mobui_watch', 'online');
        var m = $.extend({}, card);
        if (!m.title) m.title = m.name || m.original_name || '';
        if (!m.original_title) m.original_title = m.original_name || m.title;
        if (act && act !== 'online' && CardActions.run(m, act)) return;
        var hasOnline = false;
        try { hasOnline = !!Lampa.Component.get('lampac'); } catch (e) { }

        if (!hasOnline) return openCard(card, true);

        var movie = $.extend({}, card);
        if (!movie.title) movie.title = movie.name || movie.original_name || '';
        if (!movie.original_title) movie.original_title = movie.original_name || movie.title;

        var id = Lampa.Utils.hash(isSeries(movie) ? (movie.original_name || movie.original_title) : movie.original_title);
        var all = Lampa.Storage.get('clarification_search', '{}') || {};

        Lampa.Activity.push({
            url: '',
            title: Lampa.Lang.translate('title_online'),
            component: 'lampac',
            search: all[id] ? all[id] : movie.title,
            search_one: movie.title,
            search_two: movie.original_title,
            movie: movie,
            page: 1,
            clarification: all[id] ? true : false
        });
    }

    // Обычный обработчик браузера, а не jQuery: Lampa удаляет старые страницы через jQuery
    // и заодно снимает все jQuery-обработчики — кнопки шапки онлайна после смены источника
    // переставали нажиматься
    function onTap(el, fn) {
        $(el).each(function () {
            var node = this;
            node.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();
                fn.call(node, e);
            });
        });
    }

    /* ------------------------------------------------------------------ */
    /* Фон                                                                 */
    /* ------------------------------------------------------------------ */

    // Размытый фон рисуем через маленький canvas, а не CSS blur: в iOS размытие
    // обрезается по краю окна и края уходят в тень — сверху это выглядело как
    // тёмный градиент под статус-баром. Уменьшенная картинка, растянутая обратно,
    // даёт то же размытие, но цвет доходит до самого края
    var Bg = {
        el: null,
        src: '',
        image: null,
        init: function () {
            var self = this;
            // Два слоя: новый меш рисуется в скрытом и плавно проявляется поверх старого
            this.el = $('<div class="mobui-bg"><canvas class="mobui-bg__img"></canvas><canvas class="mobui-bg__img"></canvas><div class="mobui-bg__overlay"></div></div>');
            $('body').prepend(this.el);

            // Лёгкое зерно поверх, как «Noise» в генераторе меш-градиентов: убирает полосы
            try {
                var nz = document.createElement('canvas');
                nz.width = nz.height = 96;
                var nc = nz.getContext('2d'), nd = nc.createImageData(96, 96);
                for (var q = 0; q < nd.data.length; q += 4) {
                    var vq = 96 + Math.random() * 64;
                    nd.data[q] = nd.data[q + 1] = nd.data[q + 2] = vq;
                    nd.data[q + 3] = 6;
                }
                nc.putImageData(nd, 0, 0);
                // Зерно в один физический пиксель экрана, а не крупными точками
                var dpr = Math.max(1, Math.min(3, window.devicePixelRatio || 1));
                this.el.find('.mobui-bg__overlay').css({
                    'background-image': 'url(' + nz.toDataURL() + ')',
                    'background-size': Math.round(96 / dpr) + 'px'
                });
            } catch (e) { }

            // Фон принадлежит открытой странице: на главной — текущий слайд,
            // на странице фильма/сериала — его собственный постер
            Lampa.Listener.follow('activity', function (e) {
                if (e.type !== 'start') return;
                if (e.component === 'main') self.fromHero();
                else if (e.component === 'full') self.fromCard(e.object && e.object.card);
                else if (e.component === 'lampac' || e.component === 'uakino_online') self.fromCard(e.object && e.object.movie, true);
            });

            Lampa.Listener.follow('full', function (e) {
                if (e.type !== 'complite' || !e.data || !e.data.movie) return;
                var act = Lampa.Activity.active();
                if (act && act.component === 'full') self.fromCard(e.data.movie);
            });

            var timer;
            window.addEventListener('resize', function () {
                clearTimeout(timer);
                timer = setTimeout(function () { self.draw(); }, 200);
            });
        },
        fromHero: function () {
            var src = $('.mobui-hero').filter(function () { return $(this).data('bg'); }).last().data('bg');
            if (src) this.set(src);
        },

        fromCard: function (card, wide) {
            if (!card) return;
            var path = wide ? (card.backdrop_path || card.poster_path) : (card.poster_path || card.backdrop_path);
            if (path) this.set(tmdbImg(path, 'w500'));
        },

        set: function (src) {
            if (!src || src === this.src) return;
            this.src = src;
            var self = this;
            var load = function (cors) {
                var img = new Image();
                if (cors) img.crossOrigin = 'anonymous';
                img.onload = function () {
                    if (self.src !== src) return;
                    self.image = img;
                    self.draw();
                };
                // Сервер картинок без CORS — грузим как обычно, только без подбора цвета
                img.onerror = function () { if (cors && self.src === src) load(false); };
                img.src = src;
            };
            load(true);
        },
        // Фон как в макете: первый экран — меш-градиент из трёх цветов картинки,
        // ниже — один цвет по картинке. Поверх — тёмный слой 64%.
        // Меш едет вверх вместе с прокруткой страницы
        draw: function () {
            var img = this.image;
            if (!img || !this.el) return;

            var layers = this.el.find('.mobui-bg__img');
            var canvas = layers.filter(':not(.ready)')[0] || layers[0];
            var old = layers.not(canvas);
            var w = window.innerWidth;
            var h = window.innerHeight;
            var pal = this.palette(img);

            canvas.width = Math.round(w / 2);
            canvas.height = Math.round(h / 2);
            var c = canvas.getContext('2d');
            var W = canvas.width, H = canvas.height;

            if (pal) {
                this.mesh(c, W, H, pal);
                this.el.css('background-color', 'rgb(' + pal.base.join(',') + ')');
            }
            else {
                // Картинку не дали прочитать (нет CORS) — размытая картинка, как раньше
                var iw = img.naturalWidth, ih = img.naturalHeight;
                if (!iw || !ih) return;
                var small = document.createElement('canvas');
                small.width = Math.max(4, Math.round(w / 32));
                small.height = Math.max(4, Math.round(h / 32));
                var scale = Math.max(w / iw, h / ih);
                var sw = w / scale, sh = h / scale;
                try {
                    small.getContext('2d').drawImage(img, (iw - sw) / 2, 0, sw, sh, 0, 0, small.width, small.height);
                    c.imageSmoothingEnabled = true;
                    c.drawImage(small, 0, 0, W, H);
                } catch (e) { }
            }

            old.removeClass('ready');
            $(canvas).addClass('ready');
            this.scrollFollow();

            this.tint(pal ? pal.top : null);
        },

        mix: function (a, b, k) {
            return [0, 1, 2].map(function (i) { return Math.round(a[i] * k + b[i] * (1 - k)); });
        },

        // Палитра как у генераторов меш-градиентов: k-средних по уменьшенной обложке.
        // Самый большой кластер (то, чего в обложке больше всего) — сверху, два других
        // заметных цвета — внизу слева (светлее) и справа. Основа ниже первого экрана —
        // главный цвет, сильно затемнённый
        palette: function (img) {
            try {
                var cw = 32, ch = 48;
                var cv = document.createElement('canvas');
                cv.width = cw; cv.height = ch;
                var cx = cv.getContext('2d');
                cx.drawImage(img, 0, 0, cw, ch);
                var d = cx.getImageData(0, 0, cw, ch).data;

                var px = [];
                for (var i = 0; i < d.length; i += 4) px.push([d[i], d[i + 1], d[i + 2]]);

                var dist = function (a, b) { var r = a[0] - b[0], g = a[1] - b[1], bl = a[2] - b[2]; return r * r * 0.3 + g * g * 0.59 + bl * bl * 0.11 + (r * r + g * g + bl * bl) * 0.3; };
                var sat = function (c) { var mx = Math.max(c[0], c[1], c[2]), mn = Math.min(c[0], c[1], c[2]); return mx ? (mx - mn) / mx : 0; };
                var lum = function (c) { return c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11; };

                // Центры: самые далёкие друг от друга пиксели (детерминированно)
                var K = 6, cent = [px[Math.floor(px.length / 2)].slice()];
                while (cent.length < K) {
                    var far = null, fd = -1;
                    for (var p = 0; p < px.length; p += 3) {
                        var md = Infinity;
                        for (var k = 0; k < cent.length; k++) md = Math.min(md, dist(px[p], cent[k]));
                        if (md > fd) { fd = md; far = px[p]; }
                    }
                    cent.push(far.slice());
                }

                var count = [];
                for (var it = 0; it < 8; it++) {
                    var sum = cent.map(function () { return [0, 0, 0]; });
                    count = cent.map(function () { return 0; });
                    px.forEach(function (c) {
                        var bi = 0, bd = Infinity;
                        for (var k = 0; k < cent.length; k++) { var dd = dist(c, cent[k]); if (dd < bd) { bd = dd; bi = k; } }
                        sum[bi][0] += c[0]; sum[bi][1] += c[1]; sum[bi][2] += c[2]; count[bi]++;
                    });
                    cent = cent.map(function (c, k) { return count[k] ? sum[k].map(function (v) { return v / count[k]; }) : c; });
                }

                var cl = cent.map(function (c, k) { return { c: c.map(Math.round), n: count[k] }; })
                    .filter(function (x) { return x.n > 0; });

                // Почти чёрное и почти белое без цвета — не в приоритете
                cl.forEach(function (x) {
                    var l = lum(x.c), sv = sat(x.c);
                    x.w = x.n * (0.4 + sv) * ((l < 28 || (l > 225 && sv < 0.15)) ? 0.25 : 1);
                });
                cl.sort(function (a, b) { return b.w - a.w; });

                var top = cl[0].c;
                var rest = [];
                for (var j = 1; j < cl.length && rest.length < 2; j++) {
                    if (dist(cl[j].c, top) > 1500 && rest.every(function (r) { return dist(r, cl[j].c) > 1500; })) rest.push(cl[j].c);
                }
                while (rest.length < 2) rest.push(cl[Math.min(rest.length + 1, cl.length - 1)].c);
                rest.sort(function (a, b) { return lum(b) - lum(a); });

                // Как в генераторах — чуть сочнее исходника: больше насыщенности и яркости
                var vivid = function (c) {
                    var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255;
                    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), v = mx, sv = mx ? (mx - mn) / mx : 0;
                    var h = 0, dd = mx - mn;
                    if (dd) h = mx === r ? ((g - b) / dd) % 6 : mx === g ? (b - r) / dd + 2 : (r - g) / dd + 4;
                    h = (h * 60 + 360) % 360;
                    sv = Math.min(1, sv * 1.35 + 0.05);
                    v = Math.min(1, Math.max(v * 1.15, 0.42));
                    var C = v * sv, X = C * (1 - Math.abs((h / 60) % 2 - 1)), m = v - C, q;
                    q = h < 60 ? [C, X, 0] : h < 120 ? [X, C, 0] : h < 180 ? [0, C, X] : h < 240 ? [0, X, C] : h < 300 ? [X, 0, C] : [C, 0, X];
                    return q.map(function (t) { return Math.round((t + m) * 255); });
                };

                return {
                    top: vivid(top),
                    left: vivid(rest[0]),
                    right: vivid(rest[1]),
                    base: top.map(function (v) { return Math.round(v * 0.32); })
                };
            } catch (e) { return null; }
        },

        // Мягкий меш: цвет в каждой точке — смесь трёх цветов с весами по расстоянию
        // (как «Soft Bézier»). Считаем на маленькой сетке и растягиваем со сглаживанием
        mesh: function (c, W, H, pal) {
            var gw = 24, gh = Math.max(24, Math.round(24 * H / W));
            var grid = document.createElement('canvas');
            grid.width = gw; grid.height = gh;
            var gx = grid.getContext('2d');
            var img = gx.createImageData(gw, gh);
            var asp = H / W;

            // Два ярких цвета — в верхних углах, главный цвет обложки — ниже, и он же
            // плавно темнеет в основу: шва между первым экраном и заливкой нет
            var pts = [
                { x: -0.1, y: 0.02 * asp, c: pal.left, k: 1 },
                { x: 1.1, y: -0.02 * asp, c: pal.right, k: 1 },
                { x: 0.5, y: 0.85 * asp, c: pal.top, k: 1.8 }
            ];

            for (var y = 0; y < gh; y++) {
                for (var x = 0; x < gw; x++) {
                    var u = x / (gw - 1), v = y / (gh - 1) * asp;
                    var r = 0, g = 0, b = 0, ws = 0;
                    for (var i = 0; i < 3; i++) {
                        var dx = u - pts[i].x, dy = v - pts[i].y;
                        var w = pts[i].k / Math.pow(dx * dx + dy * dy + 0.02, 1.25);
                        r += pts[i].c[0] * w; g += pts[i].c[1] * w; b += pts[i].c[2] * w; ws += w;
                    }
                    var o = (y * gw + x) * 4;
                    img.data[o] = r / ws; img.data[o + 1] = g / ws; img.data[o + 2] = b / ws; img.data[o + 3] = 255;
                }
            }
            gx.putImageData(img, 0, 0);

            c.imageSmoothingEnabled = true;
            try { c.imageSmoothingQuality = 'high'; } catch (e) { }
            c.drawImage(grid, 0, 0, W, H);

            // Низ первого экрана плавно уходит в основу, ниже — ровная заливка
            var base = 'rgba(' + pal.base.join(',') + ',';
            var fade = c.createLinearGradient(0, H * 0.45, 0, H);
            fade.addColorStop(0, base + '0)');
            fade.addColorStop(1, base + '1)');
            c.fillStyle = fade;
            c.fillRect(0, 0, W, H);
        },

        // Меш занимает первый экран и уезжает вместе со страницей
        scrollFollow: function () {
            var self = this;
            if (this.following) return;
            this.following = true;

            var canvas = this.el.find('.mobui-bg__img');
            var raf = 0;
            var update = function () {
                raf = 0;
                var act = Lampa.Activity.active();
                var top = 0;
                try {
                    var box = act && act.activity && $(act.activity.render()).find('.scroll--over, .scroll').first()[0];
                    if (box) top = box.scrollTop || 0;
                    if (!top && box) {
                        var content = box.querySelector('.scroll__content, .scroll__body');
                        var m = content && /translate3?d?\(\s*[-\d.]+px\s*,\s*(-?[\d.]+)px/.exec(content.style.transform || '');
                        if (m) top = -parseFloat(m[1]);
                    }
                } catch (e) { }
                canvas.css('transform', 'translate3d(0,' + (-Math.max(0, top)) + 'px,0)');
            };

            document.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(update); }, { capture: true, passive: true });
            Lampa.Listener.follow('activity', function (e) { if (e.type === 'start') setTimeout(update, 50); });
            setInterval(function () { if (!raf) raf = requestAnimationFrame(update); }, 500);
        },

        // iOS рисует под статус-баром градиент цветом фона страницы (html/body), поверх
        // шапки. Красим фон страницы в цвет верха фона (с учётом затемнения 64%)
        tint: function (col) {
            var color = StatusBar.color;
            if (col) color = 'rgb(' + Math.round(col[0] * 0.36) + ',' + Math.round(col[1] * 0.36) + ',' + Math.round(col[2] * 0.36) + ')';
            this.color = color;
            this.paint();
        },

        paint: function () {
            if (!this.color) return;
            [document.documentElement, document.body].forEach(function (el) {
                if (el) el.style.setProperty('background-color', Bg.color, 'important');
            });

            // Непрозрачный статус-бар iOS красит цветом theme-color — ставим тот же цвет,
            // что у фона под шапкой, чтобы статус-бар и шапка были одной полосой
            if (StatusBar.lockTheme) StatusBar.lockTheme();
        }
    };

    /* ------------------------------------------------------------------ */
    /* Шапка                                                               */
    /* ------------------------------------------------------------------ */

    var Header = {
        el: null,
        init: function () {
            var self = this;

            this.el = $(
                '<div class="mobui-head">' +
                    '<div class="mobui-head__leading">' +
                        '<div class="mobui-head__menu">' + icon('menu') + '</div>' +
                        '<div class="mobui-head__titles"><div class="mobui-head__title"></div><div class="mobui-head__sub"></div></div>' +
                    '</div>' +
                    '<div class="mobui-head__actions">' +
                        '<div class="mobui-head__bell">' + icon('bell-dot') + '</div>' +
                        '<div class="mobui-avatar mobui-head__avatar"></div>' +
                    '</div>' +
                '</div>'
            );

            $('.head').append(this.el);

            onTap(this.el.find('.mobui-head__menu'), function () { Drawer.open(); });
            onTap(this.el.find('.mobui-head__bell'), function () { Notify.open(); });
            onTap(this.el.find('.mobui-head__avatar'), function () { Lampa.Controller.toggle('settings'); });

            var title = $('.head .head__title');
            var sync = function () { self.setTitle(title.text()); };

            if (title.length && window.MutationObserver) {
                new MutationObserver(sync).observe(title[0], { childList: true, characterData: true, subtree: true });
            }

            sync();
            this.updateProfile();
            this.updateBell();

            setInterval(function () { self.updateBell(); }, 10000);
        },
        // Подзаголовок под названием раздела — на странице онлайна там название фильма
        setSub: function (text) {
            this.el.find('.mobui-head__sub').text(text || '');
            this.el.toggleClass('mobui-head--sub', !!text);
        },
        setTitle: function (text) {
            text = (text || '').split(' - ')[0].trim();
            this.el.find('.mobui-head__title').text(text);
        },
        profileName: function () {
            var custom = Lampa.Storage.get('mobui_profile_name', '');
            if (custom) return custom;

            var acc = Lampa.Storage.get('account', '{}') || {};
            if (acc.profile && acc.profile.name) return acc.profile.name;
            if (acc.email) return acc.email.split('@')[0];

            return 'Lampa';
        },
        updateProfile: function () {
            var name = this.profileName();
            $('.mobui-avatar').text(name.charAt(0).toUpperCase());
            $('.mobui-profile__name').text(name);
        },
        updateBell: function () {
            var count = 0;
            try { count = Feed.unread(); } catch (e) { }
            var bell = this.el.find('.mobui-head__bell').toggleClass('has-new', count > 0);

            // Вырез под точку: iOS не перерисовывает маску, если просто спрятать круг в ней,
            // и колокольчик оставался «надкушенным». Поэтому маску снимаем с иконки целиком
            var g = bell.find('[mask], [data-mask]');
            g.each(function () {
                if (!this.getAttribute('data-mask')) this.setAttribute('data-mask', this.getAttribute('mask'));
                if (count > 0) this.setAttribute('mask', this.getAttribute('data-mask'));
                else this.removeAttribute('mask');
            });
        }
    };

    /* ------------------------------------------------------------------ */
    /* Нижняя панель                                                       */
    /* ------------------------------------------------------------------ */

    var TabBar = {
        el: null,
        init: function () {
            var self = this;
            var tabs = [
                { id: 'main', icon: 'tab-home', label: Lampa.Lang.translate('title_main') },
                { id: 'search', icon: 'tab-search', label: Lampa.Lang.translate('search') },
                { id: 'favorite', icon: 'tab-bookmark', label: Lampa.Lang.translate('settings_input_links') },
                { id: 'settings', icon: 'tab-settings', label: Lampa.Lang.translate('menu_settings') }
            ];

            this.el = $('<div class="mobui-tabbar"><div class="mobui-tabbar__back">' + icon('chevron-left') + '</div><div class="mobui-tabbar__tabs"></div></div>');

            tabs.forEach(function (tab) {
                var item = $('<div class="mobui-tab" data-tab="' + tab.id + '"><div class="mobui-tab__icon">' + icon(tab.icon) + '</div><div class="mobui-tab__label">' + esc(tab.label) + '</div></div>');
                onTap(item, function () { self.go(tab.id); });
                self.el.find('.mobui-tabbar__tabs').append(item);
            });

            onTap(this.el.find('.mobui-tabbar__back'), function () { Lampa.Controller.back(); });

            $('body').append(this.el);

            Lampa.Listener.follow('activity', function (e) {
                if (e.type === 'start' || e.type === 'archive' || e.type === 'destroy') setTimeout(function () { self.update(); }, 50);
            });

            if (Lampa.Controller.listener) {
                Lampa.Controller.listener.follow('toggle', function () { setTimeout(function () { self.update(); }, 50); });
            }

            this.update();
        },
        // Закрывает всё, что открыто поверх страниц: меню, уведомления, поиск, настройки,
        // «Расширения», модальные окна. Идём «назад», пока не вернёмся к контенту
        closeOverlays: function () {
            Drawer.close(true);
            Notify.close(true);

            if ($('body').hasClass('search--open')) {
                try { Lampa.Search.close(); } catch (e) { }
            }

            for (var guard = 0; guard < 8; guard++) {
                var name = this.controller();
                if (!name || name === 'content' || name === 'head' || name.indexOf('mobui_') === 0) break;

                Lampa.Controller.back();
            }

            if (this.controller() !== 'content') Lampa.Controller.toggle('content');
        },
        controller: function () {
            try { return (Lampa.Controller.enabled() || {}).name || ''; }
            catch (e) { return ''; }
        },
        // Открыто что-то поверх страниц (окно Lampa, «Расширения» и т.п.)
        overlay: function () {
            var name = this.controller();
            return !!name && ['content', 'head', 'menu', 'mobui_drawer', 'mobui_sheet'].indexOf(name) < 0;
        },
        go: function (id) {
            if (id === 'search') {
                if ($('body').hasClass('search--open')) return;
                this.closeOverlays();
                Lampa.Search.open();
                return;
            }

            if (id === 'settings') {
                if ($('body').hasClass('settings--open')) return;
                this.closeOverlays();
                Lampa.Controller.toggle('settings');
                return;
            }

            var act = Lampa.Activity.active();
            var onMain = id === 'main' && act && act.component === 'main' && !$('body').hasClass('search--open') && !this.overlay();

            this.closeOverlays();

            // Уже на главной — не пересоздаём её, а просто поднимаемся наверх
            if (onMain) {
                var scroller = $('.activity--active .activity__body .scroll').eq(0)[0];
                if (scroller) {
                    try { scroller.scrollTo({ top: 0, behavior: 'smooth' }); }
                    catch (e) { scroller.scrollTop = 0; }
                }
                return;
            }

            var item = $('.menu .menu__item[data-action="' + id + '"]').eq(0);

            if (item.length) item.trigger('hover:enter');
            else if (id === 'main') {
                Lampa.Activity.push({ url: '', title: Lampa.Lang.translate('title_main'), component: 'main', source: Lampa.Storage.field('source') });
            }
        },
        current: function () {
            var body = $('body');
            if (body.hasClass('search--open')) return 'search';
            if (body.hasClass('settings--open')) return 'settings';

            var ctrl = this.controller();
            if (ctrl.indexOf('extensions') === 0 || ctrl.indexOf('settings') === 0) return 'settings';
            if (this.overlay()) return '';

            var act = Lampa.Activity.active();
            var comp = act && act.component;

            if (comp === 'main') return 'main';
            if (comp === 'bookmarks' || (comp === 'favorite' && act.type === 'book')) return 'favorite';

            return '';
        },
        update: function () {
            var cur = this.current();
            var body = $('body');

            this.el.find('.mobui-tab').each(function () {
                $(this).toggleClass('active', $(this).data('tab') === cur);
            });

            var canBack = body.hasClass('search--open') || body.hasClass('settings--open') || cur !== 'main';
            this.el.toggleClass('with-back', !!canBack);

            Drawer.markActive();
        }
    };

    /* ------------------------------------------------------------------ */
    /* Боковое меню                                                        */
    /* ------------------------------------------------------------------ */

    var MENU_ICONS = {
        main: 'm-home', movie: 'm-movies', tv: 'm-series', cartoon: 'm-cartoons', myperson: 'm-persons',
        catalog: 'm-catalogue', filter: 'm-filter', favorite: 'm-favorites', history: 'm-history',
        subscribes: 'm-subscriptions', timetable: 'm-schedule', mytorrents: 'm-torrents',
        settings: 'm-settings', about: 'm-info', console: 'm-console', edit: 'm-edit'
    };

    var DEFAULT_ORDER = ['main', 'feed', 'movie', 'cartoon', 'tv', 'myperson', 'catalog', 'filter', 'relise', 'anime', 'favorite', 'history', 'subscribes', 'timetable', 'mytorrents'];

    var Drawer = {
        el: null,
        menu: null,
        home: null,
        opened: false,
        editing: false,
        active: 'main',

        init: function () {
            var self = this;

            this.el = $(
                '<div class="mobui-drawer">' +
                    '<div class="mobui-drawer__scrim"></div>' +
                    '<div class="mobui-drawer__panel">' +
                        '<div class="mobui-drawer__body">' +
                            '<div class="mobui-profile"><div class="mobui-avatar"></div><div class="mobui-profile__name"></div></div>' +
                            '<div class="mobui-divider"></div>' +
                            '<div class="mobui-drawer__menu"></div>' +
                        '</div>' +
                        '<div class="mobui-edit">' +
                            '<div class="mobui-edit__head">' + esc(t('edit_menu')) + '</div>' +
                            '<div class="mobui-edit__list"></div>' +
                            '<div class="mobui-edit__buttons">' +
                                '<div class="mobui-btn mobui-btn--ghost mobui-edit__reset">' + esc(t('reset')) + '</div>' +
                                '<div class="mobui-btn mobui-btn--white mobui-edit__done">' + esc(t('done')) + '</div>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                '</div>'
            );

            $('body').append(this.el);

            onTap(this.el.find('.mobui-drawer__scrim'), function () {
                if (self.editing) self.stopEdit(false);
                self.close();
            });

            onTap(this.el.find('.mobui-edit__reset'), function () { self.resetEdit(); });
            onTap(this.el.find('.mobui-edit__done'), function () { self.stopEdit(true); });

            // Пункт меню выбран — сначала возвращаем меню на место, потом срабатывают обработчики пункта
            this.el[0].addEventListener('hover:enter', function (e) {
                var item = $(e.target).closest('.menu__item');
                if (!item.length || !self.opened) return;

                var action = item.data('action');
                if (action === 'edit') return;

                // Запоминаем пункт: следующая открытая страница будет «его»
                if (action) {
                    self.pending = action;
                    clearTimeout(self.pendingTimer);
                    self.pendingTimer = setTimeout(function () { self.pending = ''; }, 3000);
                }

                self.close();
            }, true);

            // Перехватываем стандартный редактор меню
            Lampa.Listener.follow('menu', function (e) {
                if (e.type === 'action' && e.action === 'edit') {
                    e.abort();
                    if (!self.opened) self.open();
                    self.startEdit();
                }
            });

            // Lampa сама вызывает меню (например, кнопкой «влево» с края) — открываем наше
            this.patchMenuController();

            // Страница, открытая из меню, помнит свой пункт — и при возврате «назад» тоже
            Lampa.Listener.follow('activity', function (e) {
                if (e.type !== 'start' || !e.object) return;
                if (self.pending && !e.object.mobuiMenu) {
                    e.object.mobuiMenu = self.pending;
                    self.pending = '';
                }
            });

            this.decorate();
        },

        patchMenuController: function () {
            var self = this;

            Lampa.Controller.add('mobui_drawer', {
                toggle: function () {
                    var panel = self.editing ? self.el.find('.mobui-edit') : self.el.find('.mobui-drawer__body');
                    Lampa.Controller.collectionSet(panel);
                    Lampa.Controller.collectionFocus(false, panel);
                },
                up: function () { if (Navigator.canmove('up')) Navigator.move('up'); },
                down: function () { if (Navigator.canmove('down')) Navigator.move('down'); },
                right: function () { self.close(); },
                back: function () {
                    if (self.editing) self.stopEdit(false);
                    else self.close();
                }
            });

            Lampa.Controller.add('menu', {
                toggle: function () { self.open(); },
                back: function () { self.close(); }
            });
        },

        getMenu: function () {
            if (!this.menu || !this.menu.length) this.menu = $('.menu').eq(0);
            return this.menu;
        },

        decorate: function () {
            var menu = this.getMenu();

            menu.find('.menu__item').each(function () {
                var item = $(this);
                var action = item.data('action');
                var name = MENU_ICONS[action];

                if (name && !item.data('mobui-icon')) {
                    item.find('.menu__ico').html(icon(name));
                    item.data('mobui-icon', true);
                }
            });
        },

        markActive: function () {
            var menu = this.getMenu();
            if (!menu) return;

            // Активен только пункт текущего раздела. На странице фильма, в поиске и т. п.
            // не подсвечиваем ничего
            var cur = TabBar.current ? TabBar.current() : '';
            var act = Lampa.Activity.active();
            var active = '';
            if (cur !== 'search' && cur !== 'settings' && act && act.mobuiMenu) active = act.mobuiMenu;
            else if (cur === 'main' || cur === 'favorite') active = cur;

            menu.find('.menu__item').removeClass('mobui-active');
            menu.find('.menu__item[data-action="' + active + '"]').eq(0).addClass('mobui-active');
        },

        open: function () {
            if (this.opened) return;

            var menu = this.getMenu();
            if (!menu.length) return;

            Notify.close(true);

            this.decorate();
            this.markActive();
            Header.updateProfile();

            this.home = menu.parent();
            this.el.find('.mobui-drawer__menu').append(menu);

            this.opened = true;
            this.el.addClass('open');
            $('body').addClass('mobui-drawer-open');

            Lampa.Controller.toggle('mobui_drawer');
        },

        close: function (silent) {
            if (!this.opened) return;

            if (this.editing) this.stopEdit(false, true);

            if (this.home && this.home.length) this.home.append(this.getMenu());

            this.opened = false;
            this.el.removeClass('open');
            $('body').removeClass('mobui-drawer-open');

            if (!silent) Lampa.Controller.toggle('content');
        },

        /* --- Редактирование меню --- */

        startEdit: function () {
            var self = this;
            var list = this.el.find('.mobui-edit__list').empty();

            this.getMenu().find('.menu__list').eq(0).find('.menu__item').each(function () {
                list.append(self.editRow($(this)));
            });

            this.editing = true;
            this.el.addClass('editing');

            Lampa.Controller.toggle('mobui_drawer');
        },

        editRow: function (orig) {
            var self = this;
            var action = orig.data('action');
            var checked = !orig.hasClass('hidden');
            var ico = MENU_ICONS[action] ? icon(MENU_ICONS[action]) : orig.find('.menu__ico').html();

            var row = $(
                '<div class="mobui-edit-item selector' + (checked ? ' checked' : '') + '">' +
                    '<div class="mobui-edit-item__content">' +
                        '<div class="mobui-edit-item__check">' + icon('checkbox-on') + icon('checkbox-off') + '</div>' +
                        '<div class="mobui-edit-item__main">' +
                            '<div class="mobui-edit-item__icon">' + ico + '</div>' +
                            '<div class="mobui-edit-item__name"></div>' +
                        '</div>' +
                    '</div>' +
                    '<div class="mobui-edit-item__handle">' + icon('drag-handle') + '</div>' +
                '</div>'
            );

            row.find('.mobui-edit-item__name').text(orig.find('.menu__text').text().trim());
            row.data('orig', orig);
            row.data('action', action);

            var toggle = function () { row.toggleClass('checked'); };

            row.on('hover:enter', toggle);
            row.on('click', function (e) {
                if ($(e.target).closest('.mobui-edit-item__handle').length) return;
                if (e.originalEvent && e.originalEvent.mobuiHandled) return;
            });

            this.bindDrag(row);

            return row;
        },

        bindDrag: function (row) {
            var self = this;
            var handle = row.find('.mobui-edit-item__handle')[0];

            handle.addEventListener('pointerdown', function (e) {
                e.preventDefault();
                e.stopPropagation();

                var list = self.el.find('.mobui-edit__list');
                var startY = e.clientY;
                var rowH = row.outerHeight();
                var offset = 0;

                row.addClass('dragging');
                list.addClass('is-dragging');

                try { handle.setPointerCapture(e.pointerId); } catch (err) { }

                var move = function (ev) {
                    ev.preventDefault();
                    offset = ev.clientY - startY;

                    var prev = row.prev('.mobui-edit-item');
                    var next = row.next('.mobui-edit-item');

                    if (offset < -rowH / 2 && prev.length) {
                        row.insertBefore(prev);
                        startY -= rowH;
                        offset += rowH;
                    }
                    else if (offset > rowH / 2 && next.length) {
                        row.insertAfter(next);
                        startY += rowH;
                        offset -= rowH;
                    }

                    row.css('transform', 'translateY(' + offset + 'px)');
                };

                var up = function () {
                    handle.removeEventListener('pointermove', move);
                    handle.removeEventListener('pointerup', up);
                    handle.removeEventListener('pointercancel', up);

                    row.removeClass('dragging').css('transform', '');
                    list.removeClass('is-dragging');
                };

                handle.addEventListener('pointermove', move);
                handle.addEventListener('pointerup', up);
                handle.addEventListener('pointercancel', up);
            });

            handle.addEventListener('click', function (e) {
                e.stopPropagation();
            }, true);
        },

        resetEdit: function () {
            var list = this.el.find('.mobui-edit__list');
            var rows = list.children('.mobui-edit-item').get();

            rows.sort(function (a, b) {
                var ia = DEFAULT_ORDER.indexOf($(a).data('action'));
                var ib = DEFAULT_ORDER.indexOf($(b).data('action'));
                if (ia < 0) ia = 100 + rows.indexOf(a);
                if (ib < 0) ib = 100 + rows.indexOf(b);
                return ia - ib;
            });

            rows.forEach(function (r) { list.append(r); });
            list.children('.mobui-edit-item').addClass('checked');
        },

        stopEdit: function (save, silent) {
            if (!this.editing) return;

            if (save) {
                var target = this.getMenu().find('.menu__list').eq(0);
                var sort = [];
                var hide = [];

                this.el.find('.mobui-edit__list .mobui-edit-item').each(function () {
                    var row = $(this);
                    var orig = row.data('orig');
                    var name = orig.find('.menu__text').text().trim();
                    var visible = row.hasClass('checked');

                    target.append(orig);
                    orig.toggleClass('hidden', !visible);

                    sort.push(name);
                    if (!visible) hide.push(name);
                });

                Lampa.Storage.set('menu_sort', sort);
                Lampa.Storage.set('menu_hide', hide);
            }

            this.editing = false;
            this.el.removeClass('editing');

            if (!silent) Lampa.Controller.toggle('mobui_drawer');
        }
    };

    /* ------------------------------------------------------------------ */
    /* Карточки и ряды                                                     */
    /* ------------------------------------------------------------------ */

    var Cards = {
        wideTitles: [],

        init: function () {
            var self = this;

            this.wideTitles = ['title_continue', 'title_watched'].map(function (k) { return Lampa.Lang.translate(k); });

            this.scan(document.body);

            if (window.MutationObserver) {
                new MutationObserver(function (mutations) {
                    for (var i = 0; i < mutations.length; i++) {
                        var added = mutations[i].addedNodes;
                        for (var j = 0; j < added.length; j++) {
                            if (added[j].nodeType === 1) self.scan(added[j]);
                        }
                    }
                }).observe(document.body, { childList: true, subtree: true });
            }
        },

        scan: function (root) {
            var self = this;

            if (root.classList && root.classList.contains('items-line')) this.line(root);
            if (root.classList && root.classList.contains('card')) this.card(root);
            if (root.classList && root.classList.contains('items-line__more')) this.more(root);

            if (root.querySelectorAll) {
                var lines = root.querySelectorAll('.items-line');
                for (var i = 0; i < lines.length; i++) this.line(lines[i]);

                var cards = root.querySelectorAll('.card');
                for (var j = 0; j < cards.length; j++) this.card(cards[j]);

                var mores = root.querySelectorAll('.items-line__more');
                for (var k = 0; k < mores.length; k++) this.more(mores[k]);
            }
        },

        // Свой ряд «Продолжить просмотр» есть — стандартный (только сериалы) на этой странице прячем
        ownContinue: function (cardEl) {
            var line = $(cardEl).closest('.items-line');
            if (!line.length || line.hasClass('mobui-own-continue')) return;

            line.addClass('mobui-own-continue');
            this.hideDuplicates(line.parent());
        },

        hideDuplicates: function (body) {
            if (!body.children('.mobui-own-continue').length) return;
            body.children('.items-line.mobui-line--wide').not('.mobui-own-continue').addClass('mobui-hidden-line');
        },

        more: function (el) {
            var more = $(el);
            if (!more.find('.mobui-chevron').length) more.append('<span class="mobui-chevron">' + icon('chevron-right') + '</span>');
        },

        // Ставит «Продолжить просмотр» сразу после карусели
        moveWide: function (body) {
            var hero = body.children('.mobui-hero');
            if (!hero.length) return;

            var wide = body.children('.items-line.mobui-line--wide').not('.mobui-hidden-line');
            if (wide.length) hero.after(wide.eq(0));
        },

        isWide: function (el) {
            var title = $(el).find('.items-line__title').eq(0).text().trim();
            return this.wideTitles.indexOf(title) >= 0;
        },

        line: function (el) {
            if (el.mobui_line) return;
            el.mobui_line = true;

            if (this.isWide(el)) {
                el.classList.add('mobui-line--wide');
                $(el).find('.card').each(function () { this.mobui_card = false; $(this).find('.mobui-card').remove(); });
                this.scan(el);

                var self = this;
                setTimeout(function () {
                    self.hideDuplicates($(el).parent());
                    self.moveWide($(el).parent());
                }, 0);
            }
        },

        card: function (el) {
            if (el.mobui_card) return;

            var data = el.card_data;
            if (!data) return;

            el.mobui_card = true;
            el.classList.add('mobui-card-el');

            if (data.mobui_continue) this.ownContinue(el);

            var view = $(el).find('.card__view');
            var wide = $(el).closest('.mobui-line--wide').length > 0;
            var person = isPerson(data);

            // Бейджи: тип + качество
            if (!person) {
                var badges = badge(isSeries(data) ? t('series') : t('movie'));
                var q = cardQuality(data);
                if (q) badges += badge(q);

                var box = $('<div class="mobui-card mobui-badges">' + badges + '</div>');
                view.append(box);

                if (!q) {
                    el.mobui_qkey = Quality.key(data);
                    el.mobui_qapply = function (quality) {
                        var b = box.find('.mobui-badge--q');
                        if (b.length) b.text(quality);
                        else box.append(badge(quality, 'mobui-badge--q'));
                    };
                    Quality.watch(el, data, el.mobui_qapply);
                }
            }

            // Рейтинг со звездой
            var vote = cardVote(data);
            if (vote && !person) view.append('<div class="mobui-card mobui-card__rating">' + rating(vote) + '</div>');

            // Подпись: жанр • год
            if (!person) {
                var meta = metaLine([cardGenre(data), cardYear(data)]);
                $(el).find('.card__title').after('<div class="mobui-card mobui-meta">' + meta + '</div>');
            }

            if (wide) this.wide(el, data, view);
        },

        wide: function (el, data, view) {
            // Кадр — случайный из первых трёх на TMDB (без текста), по центру — логотип
            var img = $('<img class="mobui-card mobui-wide-img" />');
            var logo = $('<img class="mobui-card mobui-wide-logo" />');

            img.on('load', function () { img.addClass('loaded'); });
            logo.on('load', function () {
                if (Art.isDark(logo[0])) logo.addClass('mobui-wide-logo--light');
                logo.addClass('loaded');
            });

            // Логотип читаем на любом кадре: картинку загружаем с CORS, чтобы узнать её яркость.
            // Если сервер картинок CORS не даёт — грузим как обычно, без проверки
            logo[0].crossOrigin = 'anonymous';
            logo.on('error', function () {
                if (logo[0].crossOrigin) {
                    var src = logo.attr('src');
                    logo[0].removeAttribute('crossorigin');
                    logo.attr('src', src);
                }
            });

            view.prepend(img);
            view.append(logo);

            Art.get(data, function (art) {
                // Жанр перед годом (в истории Lampa жанров нет)
                var meta = $(el).find('.mobui-meta');
                if (art.genre && meta.length && !cardGenre(data)) meta.html(metaLine([art.genre, cardYear(data)])).show();

                var list = art.backdrops.length ? art.backdrops : (data.backdrop_path ? [data.backdrop_path] : []);
                if (list.length) img.attr('src', tmdbImg(list[Math.floor(Math.random() * list.length)], 'w780'));
                if (art.logo) logo.attr('src', tmdbImg(art.logo, 'w500'));
            });

            var percent = 0;
            var episode = '';
            var times = '';

            try {
                var tl = Lampa.Timeline.watched(data, true);

                if (isSeries(data)) {
                    var last = lastEpisode(data);
                    if (last) {
                        percent = last.percent || 0;
                        episode = metaLine(['S' + last.season, 'E' + last.episode]);
                    }
                }
                else if (tl) {
                    percent = tl.percent || 0;

                    // Где остановился и сколько идёт фильм: 00:30:00 • 01:45:00
                    if (tl.time > 0) times = esc(hms(tl.time));
                }
            } catch (e) { }

            // Прогресс — только у фильмов: у сериалов вместо него сезон и серия
            if (percent && !isSeries(data)) {
                view.addClass('mobui-has-progress');
                view.append('<div class="mobui-card mobui-progress"><div style="width:' + Math.min(100, percent) + '%"></div></div>');
            }

            // На обложке справа, в ряд с рейтингом: глазик + где остановился (фильм) или сезон/серия
            var watch = isSeries(data) ? episode : times;
            if (watch) {
                view.append('<div class="mobui-card mobui-wide-watch' + (isSeries(data) ? ' mobui-wide-watch--series' : '') + '">' + icon('episode') + '<div class="mobui-wide-watch__text">' + watch + '</div></div>');
            }
        }
    };


    /* ------------------------------------------------------------------ */
    /* Кадры и логотипы с TMDB                                             */
    /* ------------------------------------------------------------------ */

    var Art = {
        CACHE_KEY: 'mobui_art_v2',
        TTL: 7 * 24 * 3600 * 1000,
        cache: null,
        waiting: {},

        load: function () {
            if (this.cache) return;
            try { this.cache = JSON.parse(localStorage.getItem(this.CACHE_KEY) || '{}') || {}; }
            catch (e) { this.cache = {}; }
        },

        save: function () {
            var self = this;
            clearTimeout(this.timer);
            this.timer = setTimeout(function () {
                var keys = Object.keys(self.cache);
                if (keys.length > 400) {
                    keys.sort(function (a, b) { return self.cache[a].t - self.cache[b].t; });
                    keys.slice(0, keys.length - 300).forEach(function (k) { delete self.cache[k]; });
                }
                try { localStorage.setItem(self.CACHE_KEY, JSON.stringify(self.cache)); } catch (e) { }
            }, 1000);
        },

        // Тёмный логотип (как синяя надпись The Odyssey) на кадре не читается —
        // такие перекрашиваем в белый
        isDark: function (img) {
            try {
                var w = 48, h = Math.max(8, Math.round(48 * img.naturalHeight / Math.max(1, img.naturalWidth)));
                var canvas = document.createElement('canvas');
                canvas.width = w; canvas.height = h;
                var ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, w, h);

                var px = ctx.getImageData(0, 0, w, h).data;
                var sum = 0, n = 0;

                for (var i = 0; i < px.length; i += 4) {
                    if (px[i + 3] < 128) continue;
                    sum += (0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2]) / 255;
                    n++;
                }

                return n > 0 && sum / n < 0.55;
            } catch (e) { return false; }
        },

        // Логотип: на языке интерфейса, затем английский, затем любой
        pickLogo: function (logos) {
            var lang = (Lampa.Storage.field('tmdb_lang') || Lampa.Storage.get('language', 'ru') || 'ru').split(/[-_]/)[0];
            var order = [lang, 'en', null];

            for (var i = 0; i < order.length; i++) {
                var found = logos.filter(function (l) { return (l.iso_639_1 || null) === order[i] && !/\.svg$/i.test(l.file_path); });
                if (found.length) return found[0].file_path;
            }

            return logos.length ? logos[0].file_path : '';
        },

        get: function (card, cb) {
            this.load();

            var key = (isSeries(card) ? 'tv' : 'movie') + '_' + card.id;
            var c = this.cache[key];

            if (c && Date.now() - c.t < this.TTL) return cb(c);

            if (this.waiting[key]) return this.waiting[key].push(cb);
            this.waiting[key] = [cb];

            var self = this;
            var lang = (Lampa.Storage.field('tmdb_lang') || Lampa.Storage.get('language', 'ru') || 'ru').split(/[-_]/)[0];
            // Одним запросом: карточка (жанры — в истории Lampa их не хранит) + кадры и логотипы
            var method = (isSeries(card) ? 'tv' : 'movie') + '/' + card.id + '?append_to_response=images&include_image_language=' + lang + ',en,null';

            var finish = function (art) {
                var cbs = self.waiting[key] || [];
                delete self.waiting[key];
                cbs.forEach(function (f) { try { f(art); } catch (e) { } });
            };

            try {
                Lampa.Api.sources.tmdb.get(method, {}, function (json) {
                    var images = json.images || json;

                    // Кадры без текста — в том порядке, как на сайте TMDB, первые три
                    var backs = (images.backdrops || []).filter(function (b) { return !b.iso_639_1; });
                    if (!backs.length) backs = images.backdrops || [];

                    var art = {
                        backdrops: backs.slice(0, 3).map(function (b) { return b.file_path; }),
                        logo: self.pickLogo(images.logos || []),
                        genre: json.genres && json.genres.length ? json.genres[0].name : '',
                        t: Date.now()
                    };

                    self.cache[key] = art;
                    self.save();
                    finish(art);
                }, function () {
                    finish({ backdrops: [], logo: '' });
                });
            } catch (e) { finish({ backdrops: [], logo: '' }); }
        }
    };

    /* ------------------------------------------------------------------ */
    /* Качество из торрентов                                               */
    /* ------------------------------------------------------------------ */

    // Лучшее качество, в котором фильм уже раздают, берётся из того же парсера,
    // что и торренты в Lampa (у Lampac это JacRed). Результат кешируется на сутки
    var Quality = {
        CACHE_KEY: 'mobui_quality_v5',
        TTL_FOUND: 24 * 3600 * 1000,
        TTL_EMPTY: 2 * 3600 * 1000,
        KEEP: 30 * 24 * 3600 * 1000,
        MAX_PARALLEL: 6,
        RETRY_DELAYS: [8000, 25000],

        cache: null,
        queue: [],
        waiting: {},
        retries: {},
        active: 0,
        observer: null,
        saveTimer: null,

        init: function () {
            var self = this;

            try { this.cache = JSON.parse(localStorage.getItem(this.CACHE_KEY) || '{}') || {}; }
            catch (e) { this.cache = {}; }

            if (window.IntersectionObserver) {
                this.observer = new IntersectionObserver(function (entries) {
                    entries.forEach(function (entry) {
                        if (!entry.isIntersecting) return;
                        self.observer.unobserve(entry.target);
                        var job = entry.target.mobui_quality_job;
                        if (job) job();
                    });
                }, { rootMargin: '200px' });
            }
        },

        enabled: function () {
            var v = Lampa.Storage.get('mobui_quality', 'true');
            return v !== false && v !== 'false';
        },

        parser: function () {
            var url = Lampa.Storage.field('jackett_url') || '';
            if (!url) return null;

            try { url = Lampa.Utils.checkEmptyUrl(url); }
            catch (e) { if (!/^https?:/.test(url)) url = location.protocol + '//' + url; }

            return { url: url.replace(/\/+$/, '').replace('jacred.xyz', 'jac.red'), key: Lampa.Storage.field('jackett_key') || '' };
        },

        key: function (card) {
            return (isSeries(card) ? 'tv' : 'movie') + '_' + card.id;
        },

        // Сменился токен — забываем пустые результаты, чтобы перепроверить с Alloha
        reset: function () {
            var self = this;
            Object.keys(this.cache).forEach(function (k) { if (!self.cache[k].q) delete self.cache[k]; });
            try { localStorage.setItem(this.CACHE_KEY, JSON.stringify(this.cache)); } catch (e) { }
        },

        // Запись из кеша: показываем сразу, даже устаревшую; fresh — можно не перепроверять
        entry: function (card) {
            var c = this.cache[this.key(card)];
            if (!c) return null;
            var age = Date.now() - c.t;
            if (age > this.KEEP) return null;
            return { q: c.q, fresh: age < (c.q ? this.TTL_FOUND : this.TTL_EMPTY) };
        },

        store: function (card, q) {
            var self = this;
            this.cache[this.key(card)] = { q: q || '', t: Date.now() };

            clearTimeout(this.saveTimer);
            this.saveTimer = setTimeout(function () {
                var keys = Object.keys(self.cache);
                if (keys.length > 1500) {
                    keys.sort(function (a, b) { return self.cache[a].t - self.cache[b].t; });
                    keys.slice(0, keys.length - 1200).forEach(function (k) { delete self.cache[k]; });
                }
                try { localStorage.setItem(self.CACHE_KEY, JSON.stringify(self.cache)); } catch (e) { }
            }, 1000);
        },

        /* Разбор названий раздач */
        resolution: function (item) {
            var info = item.Info || {};
            if (info.quality) return info.quality;

            var t = item.Title || '';
            if (/\b(2160p|4k|uhd)\b/i.test(t)) return 2160;
            if (/\b(1080[pi]|fhd)\b/i.test(t)) return 1080;
            if (/\b720p\b/i.test(t)) return 720;
            if (/\b(480p|576p|dvdrip|satrip|tvrip|vhsrip)\b/i.test(t)) return 480;
            return 0;
        },

        isCam: function (item) {
            return /\b(cam|camrip|hdcam|ts|hdts|telesync|tc|telecine|screener|scr)\b/i.test(item.Title || '');
        },

        best: function (results, card) {
            var self = this;
            var year = parseInt(cardYear(card), 10);
            var res = 0;
            var cam = false;
            var any = false;

            results.forEach(function (item) {
                var title = item.Title || '';

                // Чужие раздачи с другим годом выпуска отбрасываем
                if (year) {
                    var years = title.match(/\b(19[2-9]\d|20[0-4]\d)\b/g);
                    if (years && !years.some(function (y) { return Math.abs(parseInt(y, 10) - year) <= 1; })) return;
                }

                if (item.Seeders === 0 && results.length > 5) return;

                any = true;

                if (self.isCam(item)) { cam = true; return; }

                var r = self.resolution(item);
                if (r > res) res = r;
            });

            if (res >= 2160) return '4K';
            if (res >= 1080) return 'FHD';
            if (res >= 720) return 'HD';
            if (res > 0) return 'SD';
            if (cam && any) return 'CamRip';
            return '';
        },

        // Публичный JacRed: сам разбирает качество раздач (поле quality) и ищет точно
        // по названию и году — так же получают качество другие плагины Lampa
        JACRED: 'https://jac.red',

        bestJac: function (list, card) {
            var self = this;
            var year = parseInt(cardYear(card), 10);
            var series = isSeries(card);
            var res = 0, cam = false, any = false;

            list.forEach(function (item) {
                // У сериала каждый сезон со своим годом: отбрасываем только раздачи старше премьеры
                if (year && item.relased && (series ? item.relased < year - 1 : Math.abs(item.relased - year) > 1)) return;

                any = true;

                if (self.isCam({ Title: item.title })) { cam = true; return; }

                var q = item.quality || self.resolution({ Title: item.title });
                if (q > res) res = q;
            });

            if (res >= 2160) return '4K';
            if (res >= 1080) return 'FHD';
            if (res >= 720) return 'HD';
            if (res > 0) return 'SD';
            if (cam && any) return 'CamRip';
            return '';
        },

        request: function (url, parse, done) {
            var finished = false;
            var finish = function (q) { if (finished) return; finished = true; done(q); };

            var xhr = new XMLHttpRequest();
            xhr.open('GET', url, true);
            xhr.timeout = 15000;
            xhr.onload = function () {
                if (xhr.status !== 200) return finish(null);
                try { finish(parse(JSON.parse(xhr.responseText))); }
                catch (e) { finish(null); }
            };
            xhr.onerror = xhr.ontimeout = function () { finish(null); };
            xhr.send();
        },

        // Порядок: Alloha (по TMDB ID, если задан токен) → JacRed
        fetch: function (card, done) {
            var self = this;

            this.fetchAlloha(card, function (q) {
                if (q) done(q);
                else self.fetchJac(card, done);
            });
        },

        ALLOHA: 'https://apbugall.org',

        bestAlloha: function (data) {
            if (!data) return '';

            var res = 0;
            var uhd = data.flags && data.flags.uhd;

            (data.translations || []).forEach(function (tr) {
                if (tr.uhd) uhd = true;
                (tr.resolutions || []).forEach(function (r) { if (r > res) res = r; });
            });

            if (uhd || res >= 2160) return '4K';
            if (res >= 1080) return 'FHD';
            if (res >= 720) return 'HD';

            var names = [].concat(data.quality || []).concat((data.translations || []).map(function (tr) { return tr.quality || ''; })).join(' ');

            if (/\b(cam|camrip|ts|telesync|tc|hdcam|hdts)\b/i.test(names)) return 'CamRip';
            if (/2160|4k|uhd/i.test(names)) return '4K';
            if (/1080/i.test(names)) return 'FHD';
            if (/720/i.test(names)) return 'HD';
            if (res > 0) return 'SD';

            return '';
        },

        // Сериалы в Alloha бывают в разных категориях (serial, tv-show, anime-serial) —
        // пробуем по очереди, пока не найдём
        fetchAlloha: function (card, done) {
            var self = this;
            Alloha.get(card, function (data) { done(data ? self.bestAlloha(data) : ''); });
        },

        fetchJac: function (card, done) {
            var self = this;
            var title = card.title || card.name || '';
            var original = card.original_title || card.original_name || title;
            var year = cardYear(card);

            var url = this.JACRED + '/api/v1.0/torrents?search=' + encodeURIComponent(original || title) +
                (title && title !== original ? '&altname=' + encodeURIComponent(title) : '') +
                '&exact=true&type=' + (isSeries(card) ? 'serial' : 'movie') +
                (year && !isSeries(card) ? '&relased=' + year : '');

            this.request(url, function (json) {
                return self.bestJac(Array.isArray(json) ? json : [], card);
            }, function (q) {
                // JacRed недоступен — спрашиваем парсер из настроек Lampa
                if (q === null) self.fetchParser(card, done);
                else done(q);
            });
        },

        fetchParser: function (card, done) {
            var p = this.parser();
            if (!p) return done(null);

            var title = card.title || card.name || '';
            var original = card.original_title || card.original_name || title;
            var year = cardYear(card);

            var url = p.url + '/api/v2.0/indexers/all/results?apikey=' + encodeURIComponent(p.key) +
                '&Query=' + encodeURIComponent(original || title) +
                '&title=' + encodeURIComponent(title) +
                '&title_original=' + encodeURIComponent(original) +
                '&year=' + encodeURIComponent(year || '0000') +
                '&is_serial=' + (isSeries(card) ? '2' : '1') +
                '&Category[]=' + (isSeries(card) ? '5000' : '2000');

            var self = this;

            this.request(url, function (json) {
                return self.best(json.Results || [], card);
            }, done);
        },

        pump: function () {
            var self = this;

            while (this.active < this.MAX_PARALLEL && this.queue.length) {
                var card = this.queue.shift();
                var key = this.key(card);

                this.active++;

                (function (card, key) {
                    self.fetch(card, function (q) {
                        self.active--;

                        // null — парсер не ответил (таймаут, 502): не кешируем и пробуем позже ещё раз
                        if (q === null) {
                            var n = self.retries[key] || 0;
                            if (n < self.RETRY_DELAYS.length) {
                                self.retries[key] = n + 1;
                                setTimeout(function () { self.queue.push(card); self.pump(); }, self.RETRY_DELAYS[n]);
                                self.pump();
                                return;
                            }
                        }
                        else self.store(card, q);

                        delete self.retries[key];

                        var cbs = self.waiting[key] || [];
                        delete self.waiting[key];
                        cbs.forEach(function (cb) { try { cb(q || ''); } catch (e) { } });

                        if (q) self.broadcast(key, q);

                        self.pump();
                    });
                })(card, key);
            }
        },

        // Сразу отдаёт качество из кеша (если есть) и в фоне обновляет устаревшее
        get: function (card, cb, first) {
            if (!card || !card.id || !this.enabled()) return;

            var c = this.entry(card);
            if (c && c.q) cb(c.q);
            if (c && c.fresh) return;

            var key = this.key(card);

            if (this.waiting[key]) { this.waiting[key].push(function (v) { if (v) cb(v); }); return; }

            this.waiting[key] = [function (v) { if (v) cb(v); }];
            if (first) this.queue.unshift(card);
            else this.queue.push(card);
            this.pump();
        },

        // Один и тот же фильм бывает в нескольких рядах: бейдж получают все его карточки
        broadcast: function (key, q) {
            $('.mobui-card-el').each(function () {
                if (this.mobui_qkey === key && this.mobui_qapply) this.mobui_qapply(q);
            });
            $('.mobui-hero__slide').each(function () {
                if (this.mobui_qkey === key && this.mobui_qapply) this.mobui_qapply(q);
            });
        },

        // Запрос — только когда карточка попала на экран
        // Запрашиваем сразу при появлении карточки, не дожидаясь прокрутки до неё
        watch: function (el, card, cb) {
            this.get(card, cb);
        }
    };

    /* ------------------------------------------------------------------ */
    /* «Продолжить просмотр» на главной: фильмы и сериалы                  */
    /* ------------------------------------------------------------------ */

    // В Lampa на главной этот ряд показывает только сериалы. Как в макете,
    // собираем свой: всё из истории просмотра (кроме досмотренного и брошенного)
    var Continue = {
        registered: false,

        register: function () {
            if (this.registered || !Lampa.ContentRows || !Lampa.ContentRows.add) return;
            this.registered = true;

            Lampa.ContentRows.add({
                name: 'mobui_continue',
                title: Lampa.Lang.translate('title_continue'),
                index: 0,
                screen: ['main'],
                call: function () {
                    var results = Continue.items();
                    if (!results.length) return;

                    return function (call) {
                        call({ results: results, title: Lampa.Lang.translate('title_continue') });
                    };
                }
            });
        },

        items: function () {
            var history = [], viewed = [], thrown = [];

            try {
                history = Lampa.Favorite.get({ type: 'history' }) || [];
                viewed = Lampa.Favorite.get({ type: 'viewed' }) || [];
                thrown = Lampa.Favorite.get({ type: 'thrown' }) || [];
            } catch (e) { return []; }

            var skip = {};
            viewed.concat(thrown).forEach(function (c) { if (c) skip[c.id] = true; });

            return history.filter(function (c) {
                return c && c.id && !skip[c.id] && (c.poster_path || c.backdrop_path);
            }).slice(0, 20).map(function (c) {
                var card = $.extend({}, c);
                card.mobui_continue = true;
                return card;
            });
        }
    };

    /* ------------------------------------------------------------------ */
    /* Hero-карусель на главной                                            */
    /* ------------------------------------------------------------------ */

    var SLIDE_TIME = 7000;

    var Hero = {
        timer: null,
        paused: false,

        init: function () {
            var self = this;

            Lampa.Listener.follow('activity', function (e) {
                if (e.component === 'main' && e.type === 'start' && self.stale) self.rebuild(e.object);
                if (e.component === 'main' && (e.type === 'start' || e.type === 'create')) self.wait(e.object);
                if (e.component === 'main' && e.type === 'start') self.resume();
            });

            var act = Lampa.Activity.active();
            if (act && act.component === 'main') this.wait(act);

            this.loadSeries();
            this.loadMovies();

            // Приложение на iPhone может висеть открытым днями: раз в 3 часа обновляем
            // список, а слайдер пересобираем при следующем заходе на главную
            setInterval(function () {
                var was = self.signature();
                self.loadMovies();
                self.loadSeries();
                setTimeout(function () { if (self.signature() !== was) self.stale = true; }, 15000);
            }, 3 * 3600 * 1000);
        },

        stale: false,

        signature: function () {
            return this.movies.concat(this.series).map(function (c) { return c.id; }).join(',');
        },

        rebuild: function (object) {
            this.stale = false;
            if (!object || !object.activity) return;
            $(object.activity.render()).find('.mobui-hero').remove();
        },

        movies: [],
        moviesDone: false,

        // Фильмы для слайдера берём прямо из TMDB («Сегодня в тренде»), а не из ряда на
        // странице: Lampa рисует в ряду только первые несколько карточек, и слайдер
        // получал 3 фильма. Старые фильмы из тренда не берём
        loadMovies: function () {
            var self = this;
            var minYear = new Date().getFullYear() - 1;
            try {
                Lampa.Api.sources.tmdb.get('trending/movie/day', {}, function (json) {
                    self.movies = (json.results || []).filter(function (c) {
                        return c.poster_path && c.backdrop_path && parseInt(cardYear(c), 10) >= minYear;
                    }).slice(0, 6).map(function (c) {
                        c.source = 'tmdb';
                        return c;
                    });
                    self.moviesDone = true;
                }, function () { self.moviesDone = true; });
            } catch (e) { this.moviesDone = true; }
        },

        series: [],
        seriesDone: false,

        // Новые сериалы для слайдера: вышли за последние ~4 месяца, по популярности.
        // Новости, реалити и ток-шоу не берём
        loadSeries: function () {
            var self = this;
            var d = new Date();
            var to = d.toISOString().slice(0, 10);
            d.setDate(d.getDate() - 120);
            var from = d.toISOString().slice(0, 10);

            var method = 'discover/tv?sort_by=popularity.desc&first_air_date.gte=' + from +
                '&first_air_date.lte=' + to + '&vote_count.gte=20&without_genres=10763,10764,10767';

            try {
                Lampa.Api.sources.tmdb.get(method, {}, function (json) {
                    self.series = (json.results || []).filter(function (c) {
                        return c.poster_path && c.backdrop_path;
                    }).slice(0, 4).map(function (c) {
                        c.source = 'tmdb';
                        return c;
                    });
                    self.seriesDone = true;
                }, function () { self.seriesDone = true; });
            } catch (e) { this.seriesDone = true; }
        },

        wait: function (object) {
            var self = this;
            var tries = 0;

            var check = function () {
                if (!object || !object.activity) return;

                var render = $(object.activity.render());
                var body = render.find('.scroll__body').eq(0);
                var line = self.sourceLine(render);

                // Через ~4 с без нужного ряда — берём первый обычный ряд
                if (!line.length && tries > 80) {
                    line = render.find('.items-line').filter(function () {
                        return !Cards.isWide(this) && $(this).find('.card').length >= 3;
                    }).eq(0);
                }

                // Ждём новые сериалы (до ~2,5 с), чтобы слайдер не пересобирался потом
                var ready = (self.seriesDone && self.moviesDone) || tries > 50;

                if (ready && body.length && line.length && line.find('.card').length >= 3) {
                    if (!body.children('.mobui-hero').length) self.build(body, line);
                }
                else if (tries++ < 400) setTimeout(check, 50);
            };

            check();
        },

        // Источник слайдера — новинки: ряд «Сейчас смотрят» (в кино/цифре сейчас),
        // если его нет — «Сегодня в тренде». Рекомендации и прочие ряды не берём
        sourceLine: function (render) {
            var lines = render.find('.items-line').filter(function () {
                return !Cards.isWide(this) && $(this).find('.card').length >= 3;
            });

            var titles = ['title_now_watch', 'title_trend_day', 'title_trend_week'].map(function (k) { return Lampa.Lang.translate(k); });

            for (var i = 0; i < titles.length; i++) {
                var found = lines.filter(function () {
                    return $(this).find('.items-line__title').eq(0).text().trim() === titles[i];
                }).eq(0);

                if (found.length) return found;
            }

            // Пока нужный ряд не загрузился — ждём (Lampa подгружает ряды по очереди)
            return $();
        },

        collect: function (line) {
            var items = [];

            var minYear = new Date().getFullYear() - 1;
            var all = [];

            line.find('.card').each(function () {
                var d = this.card_data;
                if (d && d.poster_path && !all.find(function (i) { return i.id === d.id; })) all.push(d);
            });

            // Только свежие релизы; если таких мало — берём ряд как есть
            var fresh = all.filter(function (d) { return parseInt(cardYear(d), 10) >= minYear; });

            var movies = this.movies.length >= 3 ? this.movies : (fresh.length >= 3 ? fresh : all);

            // Чередуем: фильм, фильм, сериал… — всего до 8 слайдов
            var series = this.series.filter(function (c) {
                return !movies.find(function (m) { return m.id === c.id; });
            });
            var m = 0, t = 0;
            while (items.length < 8 && (m < movies.length || t < series.length)) {
                if (m < movies.length) items.push(movies[m++]);
                if (items.length < 8 && m < movies.length) items.push(movies[m++]);
                if (items.length < 8 && t < series.length) items.push(series[t++]);
            }

            return items;
        },

        build: function (body, line) {
            var self = this;
            var items = this.collect(line);

            if (!items.length) return;

            var hero = $('<div class="mobui-hero"><div class="mobui-hero__track"></div><div class="mobui-hero__pager"><div class="mobui-hero__dots"></div><div class="mobui-hero__pause">' + icon('pause') + icon('play-16') + '</div></div></div>');
            var track = hero.find('.mobui-hero__track');
            var dots = hero.find('.mobui-hero__dots');

            items.forEach(function (card, i) {
                var slide = $(
                    '<div class="mobui-hero__slide">' +
                        '<div class="mobui-hero__poster">' +
                            '<div class="mobui-hero__shadow"></div>' +
                            '<img src="' + esc(tmdbImg(card.poster_path, 'w500')) + '" />' +
                            '<div class="mobui-hero__badges">' + badge(isSeries(card) ? t('series') : t('movie'), 'mobui-badge--big') + (cardQuality(card) ? badge(cardQuality(card), 'mobui-badge--big') : '') + '</div>' +
                            '<div class="mobui-hero__rating">' + rating(cardVote(card), true) + '</div>' +
                            '<div class="mobui-hero__bottom">' +
                                '<div class="mobui-btn mobui-btn--white mobui-hero__watch">' + icon('play') + '<span>' + esc(t('watch')) + '</span></div>' +
                                '<div class="mobui-hero__actions">' +
                                    '<div class="mobui-hero__book">' + icon('bookmark-16') + '</div>' +
                                '</div>' +
                            '</div>' +
                        '</div>' +
                    '</div>'
                );

                onTap(slide.find('.mobui-hero__watch'), function () { watchOnline(card); });
                onTap(slide.find('.mobui-hero__poster img'), function () { openCard(card); });
                onTap(slide.find('.mobui-hero__book'), function () {
                    try { Lampa.Favorite.toggle('book', card); } catch (e) { }
                    self.state(slide, card);
                    var on = false;
                    try { on = !!(Lampa.Favorite.check(card) || {}).book; } catch (e) { }
                    Toast.show(t(on ? 'fav_added' : 'fav_removed'), 'bookmark-16');
                });

                self.state(slide, card);

                if (!cardQuality(card)) {
                    slide[0].mobui_qkey = Quality.key(card);
                    slide[0].mobui_qapply = function (quality) {
                        var b = slide.find('.mobui-hero__badges');
                        var e = b.find('.mobui-badge--q');
                        if (e.length) e.text(quality);
                        else b.append(badge(quality, 'mobui-badge--big mobui-badge--q'));
                    };
                    Quality.get(card, slide[0].mobui_qapply, true);
                }

                track.append(slide);
                dots.append('<div class="mobui-hero__dot' + (i === 0 ? ' active' : '') + '"></div>');
            });

            onTap(hero.find('.mobui-hero__pause'), function () {
                self.paused = !self.paused;
                hero.toggleClass('paused', self.paused);
                self.schedule(hero);
            });

            dots.on('click', '.mobui-hero__dot', function () {
                self.go(hero, $(this).index());
            });

            this.bindSwipe(hero, track);

            hero.data('items', items);
            hero.data('index', 0);
            body.prepend(hero);

            // Первый ряд целиком показан в карусели — прячем его, как в макете
            line.addClass('mobui-hero-source');

            // «Продолжить просмотр» — сразу под каруселью, как в макете
            Cards.moveWide(body);

            this.select(hero, 0, items);
            this.schedule(hero);
        },

        /* Свайп без вложенной прокрутки: трек двигается transform'ом.
           Вложенный scroll-snap в iOS давал мигание старой отрисовки страницы */
        bindSwipe: function (hero, track) {
            var self = this;
            var el = track[0];
            var sx = 0, sy = 0, dx = 0, mode = '', width = 0;

            el.addEventListener('touchstart', function (e) {
                var t = e.touches[0];
                sx = t.clientX; sy = t.clientY; dx = 0; mode = '';
                width = el.clientWidth || 1;
                clearTimeout(self.timer);
                hero.addClass('holding');
            }, { passive: true });

            el.addEventListener('touchmove', function (e) {
                var t = e.touches[0];
                var mx = t.clientX - sx;
                var my = t.clientY - sy;

                if (!mode) {
                    if (Math.abs(mx) < 6 && Math.abs(my) < 6) return;
                    mode = Math.abs(mx) > Math.abs(my) ? 'x' : 'y';
                    if (mode === 'x') track.addClass('dragging');
                }

                if (mode !== 'x') return;

                e.preventDefault();
                dx = mx;

                var index = hero.data('index') || 0;
                var count = track.children().length;
                if ((index === 0 && dx > 0) || (index === count - 1 && dx < 0)) dx = dx / 3;

                self.position(track, index, dx);
            }, { passive: false });

            var end = function () {
                track.removeClass('dragging');

                if (mode === 'x') {
                    hero.data('swiped', Date.now());

                    var index = hero.data('index') || 0;
                    var count = track.children().length;

                    if (dx < -width * 0.18 && index < count - 1) index++;
                    else if (dx > width * 0.18 && index > 0) index--;

                    self.go(hero, index);
                }
                else self.schedule(hero);

                mode = '';
                dx = 0;
            };

            el.addEventListener('touchend', end);
            el.addEventListener('touchcancel', end);

            // Тап сразу после свайпа не должен открывать карточку
            el.addEventListener('click', function (e) {
                if (Date.now() - (hero.data('swiped') || 0) < 350) {
                    e.preventDefault();
                    e.stopPropagation();
                }
            }, true);
        },

        position: function (track, index, dx) {
            track.css('transform', 'translate3d(calc(' + (-index * 100) + '% + ' + (dx || 0) + 'px), 0, 0)');
        },

        state: function (slide, card) {
            var st = {};
            try { st = Lampa.Favorite.check(card) || {}; } catch (e) { }
            slide.find('.mobui-hero__book').toggleClass('on', !!st.book);
        },

        select: function (hero, index, items) {
            hero.find('.mobui-hero__dot').removeClass('active').eq(index).addClass('active');
            hero.data('index', index);

            var card = items[index];
            hero.data('bg', card ? tmdbImg(card.poster_path, 'w500') : '');

            // Фон за слайдером меняем только на главной: на странице фильма и в других
            // разделах слайдер продолжает жить в фоне, но фон страницы не трогает
            var act = Lampa.Activity.active();
            if (card && act && act.component === 'main') Bg.set(hero.data('bg'));
        },

        go: function (hero, index) {
            var track = hero.find('.mobui-hero__track');
            var count = track.children().length;
            if (!count) return;

            index = Math.max(0, Math.min(count - 1, index));

            this.position(track, index, 0);
            this.select(hero, index, hero.data('items') || []);
            this.schedule(hero);
        },

        schedule: function (hero) {
            var self = this;
            clearTimeout(this.timer);

            // Заполнение активной точки идёт столько же, сколько показывается слайд
            var dots = hero.find('.mobui-hero__dot').removeClass('run');
            hero.removeClass('holding');

            if (this.paused) return;

            var active = dots.filter('.active');
            if (active.length) {
                void active[0].offsetWidth;
                active.addClass('run');
            }

            this.timer = setTimeout(function () {
                if (!document.body.contains(hero[0])) return;

                if ($('body').hasClass('mobui-drawer-open') || $('body').hasClass('search--open') || $('body').hasClass('settings--open') || !hero.is(':visible')) {
                    return self.schedule(hero);
                }

                var count = hero.find('.mobui-hero__slide').length;
                var next = ((hero.data('index') || 0) + 1) % count;
                self.go(hero, next);
            }, SLIDE_TIME);
        },

        resume: function () {
            var hero = $('.activity--active .mobui-hero');
            if (hero.length) {
                hero.find('.mobui-hero__slide').each(function (i) {
                    var items = hero.data('items') || [];
                    if (items[i]) Hero.state($(this), items[i]);
                });
                this.select(hero, hero.data('index') || 0, hero.data('items') || []);
                this.schedule(hero);
            }
        }
    };

    /* ------------------------------------------------------------------ */
    /* Настройки                                                           */
    /* ------------------------------------------------------------------ */

    var SETTINGS_ICONS = {
        account: 's-sync', interface: 's-interface', content_rows: 's-channels', player: 's-player',
        parser: 's-parser', server: 's-torrserver', tmdb: 's-tmdb', plugins: 's-extensions',
        parental_control: 's-parental', data: 's-cache', backup: 's-cache', remote_configuration: 's-remote', more: 's-other', mobui: 's-fluidity'
    };

    var SETTINGS_CORE = ['account', 'interface', 'content_rows', 'player', 'parser', 'server', 'tmdb', 'plugins', 'parental_control', 'data', 'backup', 'remote_configuration', 'more', 'lampac', 'appletv'];

    var SETTINGS_BY_NAME = [
        [/uafresh/i, 's-uafresh'],
        [/nova/i, 's-novaplus'],
        [/к[еэ]ш|cache|кеш/i, 's-cache'],
        [/удал[её]нн|віддален|remote/i, 's-remote'],
        [/плагин|плагін|plugin/i, 's-plugins']
    ];

    var Settings = {
        init: function () {
            var self = this;

            // Lampa на узком экране закрывает настройки быстрым свайпом вниз (там это шторка снизу).
            // У нас панель справа: ловим этот жест (класс animate-down) и не даём закрыть панель
            var settingsEl = document.querySelector('.settings');
            var blockBack = 0;

            if (settingsEl && window.MutationObserver) {
                new MutationObserver(function () {
                    if (settingsEl.classList.contains('animate-down')) {
                        settingsEl.classList.remove('animate-down');
                        blockBack = Date.now() + 500;
                    }
                }).observe(settingsEl, { attributes: true, attributeFilter: ['class'] });

                var back = Lampa.Controller.back;
                Lampa.Controller.back = function () {
                    if (Date.now() < blockBack && document.body.classList.contains('settings--open')) {
                        blockBack = 0;
                        return;
                    }
                    return back.apply(this, arguments);
                };
            }

            Lampa.Settings.listener.follow('open', function (e) {
                if (e.name === 'mobui' && e.body) $(e.body).addClass('mobui-settings-own');
                // варианты «Смотреть» — кнопки, которые сейчас добавляют в карточку установленные плагины
                if (e.name === 'mobui') {
                    try {
                        var probe = CardActions.collect({ id: 0, title: '', original_title: '', name: '', source: 'tmdb' });
                        var saved = {};
                        probe.forEach(function (b) { if (b.key !== 'trailers' && b.label) saved[b.key] = b.label; });
                        var old = Lampa.Storage.get(CardActions.KEY, '{}') || {};
                        if (typeof old === 'string') { try { old = JSON.parse(old); } catch (x) { old = {}; } }
                        Lampa.Storage.set(CardActions.KEY, $.extend(old, saved));
                        CardActions.fill();
                    } catch (x) { }
                }
                if (e.name === 'main') setTimeout(function () { self.decorate(e.body || $('.settings__body')); }, 0);
            });

            Lampa.SettingsApi.addComponent({
                component: 'mobui',
                name: 'Fluidity',
                icon: icon('s-fluidity')
            });

            var add = function (o) { o.component = 'mobui'; Lampa.SettingsApi.addParam(o); };
            var title = function (name, text) { add({ param: { name: name, type: 'title' }, field: { name: text } }); };
            var on = function (v) { return v === true || v === 'true'; };

            add({
                param: { name: 'mobui_profile_name', type: 'input', values: '', default: '', placeholder: 'Lampa' },
                field: { name: t('profile_name'), description: t('profile_name_descr') },
                onChange: function () { Header.updateProfile(); }
            });

            // ---- Главная ----
            title('mobui_t_home', t('s_home'));
            CardActions.fill && setTimeout(function () { CardActions.fill(); }, 0);
            add({
                param: { name: 'mobui_watch', type: 'select', values: (CardActions.values = { online: t('w_online'), torrents: t('w_torrents') }), default: 'online' },
                field: { name: t('watch_act'), description: t('watch_act_descr') }
            });
            add({
                param: { name: 'mobui_tap', type: 'select', values: { watch: t('tap_watch'), card: t('tap_card') }, default: 'watch' },
                field: { name: t('tap'), description: t('tap_descr') }
            });
            add({
                param: { name: 'mobui_logo_size', type: 'select', values: { xs: t('logo_xs'), s: t('logo_s'), m: t('logo_m'), l: t('logo_l'), xl: t('logo_xl') }, default: 'm' },
                field: { name: t('logo_size'), description: t('logo_size_descr') },
                onChange: function (v) { LogoSize.apply(typeof v === 'string' ? v : null); }
            });
            add({
                param: { name: 'mobui_full_logo', type: 'trigger', default: true },
                field: { name: t('full_logo'), description: t('full_logo_descr') }
            });
            add({
                param: { name: 'mobui_hide_tagline', type: 'trigger', default: true },
                field: { name: t('hide_tagline'), description: t('hide_tagline_descr') }
            });
            add({
                param: { name: 'mobui_quality', type: 'trigger', default: true },
                field: { name: t('quality'), description: t('quality_descr') }
            });

            // ---- Онлайн ----
            title('mobui_t_online', t('s_online'));
            add({
                param: { name: 'mobui_online_trailer', type: 'trigger', default: false },
                field: { name: t('o_trailer'), description: t('o_trailer_descr') }
            });
            add({
                param: { name: 'mobui_trailer_lang', type: 'select', values: { auto: t('tl_auto'), ru: 'Русский', uk: 'Украинский', en: 'Английский' }, default: 'auto' },
                field: { name: t('tl'), description: t('tl_descr') }
            });
            add({
                param: { name: 'mobui_rates_btn', type: 'button' },
                field: { name: t('rates'), description: t('rates_descr') },
                onRender: function (item) {
                    try { item.find('.settings-param__descr').text(Ratings.names()); } catch (e) { }
                },
                onChange: function () {
                    Ratings.pick(function () {
                        $('.settings-param[data-name="mobui_rates_btn"] .settings-param__descr').text(Ratings.names());
                    });
                }
            });

            // ---- Для тестов (внизу) ----
            // Токен Alloha и ключи OMDb/Кинопоиска убраны из настроек: публичные токены вшиты,
            // рейтинги берутся из Trakt и Alloha. Ранее введённые значения по-прежнему используются.
            // «Сплошной фон» и «Прозрачный фон» были для отладки статус-бара iOS — больше не нужны
            title('mobui_t_tests', t('s_tests'));
            add({
                param: { name: 'mobui_translucent', type: 'trigger', default: false },
                field: { name: t('translucent'), description: t('translucent_descr') }
            });
            add({
                param: { name: 'mobui_diag', type: 'trigger', default: false },
                field: { name: t('diag'), description: t('diag_descr') },
                onChange: function (v) { Diag.toggle(on(v)); }
            });
            try { Lampa.Storage.set('mobui_testfill', false); Lampa.Storage.set('mobui_testclear', false); } catch (e) { }
        },

        decorate: function (body) {
            body = $(body);

            var folders = body.find('.settings-folder');
            if (!folders.length) return;

            var parent = folders.eq(0).parent();
            var plugins = [];

            folders.each(function () {
                var folder = $(this);
                var comp = folder.data('component') + '';
                var name = folder.find('.settings-folder__name').text();
                var ico = SETTINGS_ICONS[comp];

                if (!ico) {
                    for (var i = 0; i < SETTINGS_BY_NAME.length; i++) {
                        if (SETTINGS_BY_NAME[i][0].test(name) || SETTINGS_BY_NAME[i][0].test(comp)) { ico = SETTINGS_BY_NAME[i][1]; break; }
                    }
                }

                if (ico && !folder.data('mobui')) folder.find('.settings-folder__icon').html(icon(ico));

                if (!folder.find('.mobui-chevron').length) folder.append('<span class="mobui-chevron">' + icon('s-chevron') + '</span>');

                folder.data('mobui', true);

                if (SETTINGS_CORE.indexOf(comp) < 0) plugins.push(folder);
            });

            parent.find('.mobui-settings-divider').remove();

            // Плагины — после разделителя, «Fluidity» среди них первым
            plugins.sort(function (a, b) { return (b.attr('data-component') === 'mobui') - (a.attr('data-component') === 'mobui'); });
            if (plugins.length) {
                parent.append('<div class="mobui-divider mobui-settings-divider"></div>');
                plugins.forEach(function (f) { parent.append(f); });
            }
        }
    };

    /* ------------------------------------------------------------------ */
    /* Поиск                                                               */
    /* ------------------------------------------------------------------ */

    var Search = {
        init: function () {
            var self = this;

            if (window.MutationObserver) {
                new MutationObserver(function () { self.decorate(); }).observe($('.main-search')[0] || document.body, { childList: true, subtree: true });
            }
        },

        decorate: function () {
            var root = $('.main-search');
            if (!root.length) return;

            var input = root.find('.simple-keyboard-input');

            if (input.length && !input.data('mobui')) {
                input.data('mobui', true);
                input.attr('placeholder', t('search_placeholder'));

                var wrap = $('<div class="mobui-search-field"><div class="mobui-search-field__icon">' + icon('search-20') + '</div><div class="mobui-search-field__clear">' + icon('clear') + '</div></div>');
                input.before(wrap);
                wrap.find('.mobui-search-field__icon').after(input);

                var clear = wrap.find('.mobui-search-field__clear');
                var sync = function () { wrap.toggleClass('filled', !!input.val()); };

                input.on('input keyup change', sync);
                sync();

                onTap(clear, function () {
                    var el = input[0];
                    el.value = '';
                    ['input', 'keyup', 'change'].forEach(function (type) {
                        var ev;
                        try { ev = new Event(type, { bubbles: true }); }
                        catch (err) { ev = document.createEvent('Event'); ev.initEvent(type, true, true); }
                        el.dispatchEvent(ev);
                    });
                    sync();
                    el.focus();
                });
            }

            root.find('.search-history-key').each(function () {
                var key = $(this);
                if (!key.find('.mobui-clock').length) key.children().eq(0).prepend('<span class="mobui-clock">' + icon('clock') + '</span>');
            });

            root.find('.search-source__count').each(function () {
                var c = $(this);
                c.toggleClass('mobui-empty', !c.text().trim() || c.text().trim() === '0');
            });
        }
    };

    // Ряд актёра на главной: вместо заголовка с именем — плашка из макета
    // (фото, имя, роли, шеврон). Нажатие открывает страницу актёра
    var PersonRow = {
        cache: {},

        init: function () {
            var self = this;
            Lampa.Listener.follow('line', function (e) {
                if (e.type !== 'create' || !e.data || !e.line) return;
                if (!e.data.icon_img || e.data.icon_svg) return;
                if (String(e.data.icon_img).indexOf('w90_and_h90_face') < 0) return;
                self.build(e.line, e.data);
            });
        },

        build: function (line, data) {
            var self = this;
            var html = line.html || (line.render && line.render());
            var head = $(html).find('.items-line__head').eq(0);
            if (!head.length) return;

            var photo = String(data.icon_img).replace('w90_and_h90_face', 'w185');
            var el = $(
                '<div class="mobui-person selector">' +
                    '<div class="mobui-person__photo"><img alt=""></div>' +
                    '<div class="mobui-person__body">' +
                        '<div class="mobui-person__name"></div>' +
                        '<div class="mobui-person__roles mobui-meta"></div>' +
                    '</div>' +
                    '<div class="mobui-person__go">' + icon('chevron-right') + '</div>' +
                '</div>'
            );
            el.find('.mobui-person__name').text(data.title || '');
            el.find('img').attr('src', photo).on('error', function () { this.src = data.icon_img; });

            head.addClass('mobui-person-head').empty().append(el);

            this.info(data.title, function (info) {
                if (!info) return;
                el.data('id', info.id);
                el.find('.mobui-person__roles').html(metaLine(info.roles));
            });

            onTap(el, function () {
                var id = el.data('id');
                if (!id) return;
                Lampa.Activity.push({ url: '', title: data.title, component: 'actor', id: id, source: 'tmdb' });
            });
        },

        // Роли: основная профессия (с учётом пола) и ещё до двух из работ за кадром
        info: function (name, done) {
            if (!name) return done(null);
            if (this.cache[name]) return done(this.cache[name]);

            var self = this;
            var tmdb = Lampa.Api.sources.tmdb;

            tmdb.get('search/person?query=' + encodeURIComponent(name), {}, function (json) {
                var p = (json.results || []).filter(function (r) { return r.name === name; })[0] || (json.results || [])[0];
                if (!p) return done(null);

                var role = function (dep) {
                    if (dep === 'Acting') return t(p.gender === 1 ? 'role_actress' : 'role_actor');
                    var map = { Directing: 'role_director', Production: 'role_producer', Writing: 'role_writer' };
                    return map[dep] ? t(map[dep]) : '';
                };

                tmdb.get('person/' + p.id + '/combined_credits', {}, function (cr) {
                    var count = {};
                    (cr.crew || []).forEach(function (c) { if (c.department) count[c.department] = (count[c.department] || 0) + 1; });
                    var deps = Object.keys(count).sort(function (a, b) { return count[b] - count[a]; });

                    var roles = [role(p.known_for_department || 'Acting')];
                    deps.forEach(function (d) {
                        var r = role(d);
                        if (r && roles.indexOf(r) < 0 && roles.length < 3) roles.push(r);
                    });

                    var info = { id: p.id, roles: roles.filter(Boolean) };
                    self.cache[name] = info;
                    done(info);
                }, function () {
                    var info = { id: p.id, roles: [role(p.known_for_department || 'Acting')].filter(Boolean) };
                    self.cache[name] = info;
                    done(info);
                });
            }, function () { done(null); });
        }
    };

    /* ------------------------------------------------------------------ */
    /* Онлайн (страница Lampac): структура из макетов, стили — наши        */
    /* ------------------------------------------------------------------ */

    // Плашка над табами: уведомления ленты, «Добавлено в закладки» и т. п.
    var Toast = {
        el: null,
        timer: null,
        tap: null,
        show: function (text, ic, tap, ms) {
            var self = this;
            if (!this.el || !document.body.contains(this.el[0])) {
                this.el = $('<div class="mobui-toast selector"><i class="mobui-toast__icon"></i><div class="mobui-toast__text"></div></div>');
                $('body').append(this.el);
                onTap(this.el, function () {
                    self.el.removeClass('show');
                    if (self.tap) self.tap();
                });
            }
            this.tap = tap || null;
            this.el.find('.mobui-toast__icon').html(icon(ic || 'bell')).toggleClass('mobui-toast__icon--sm', !!ic && ic !== 'bell');
            this.el.find('.mobui-toast__text').text(text);
            this.el.addClass('show');
            clearTimeout(this.timer);
            this.timer = setTimeout(function () { self.el.removeClass('show'); }, ms || 3000);
        }
    };

    // Alloha: качество, рейтинги Кинопоиска и IMDb. Токены публичные — работают у всех без
    // настройки; свой токен из настроек (если введён) идёт первым
    var Alloha = {
        URL: 'https://apbugall.org',
        TOKENS: ['7fda2b04f6ae5e0e228bda812b0dee', '9fd297e16a44f35a4dfdabacb309fb', '952c0171d022d032a13d1a5c7a99fa'],
        mem: {},
        wait: {},

        tokens: function () {
            var own = (Lampa.Storage.get('mobui_alloha_token', '') + '').trim();
            var list = this.TOKENS.slice();
            // разные пользователи начинают с разных токенов, чтобы не упираться в лимит одного
            var shift = Math.floor(Math.random() * list.length);
            list = list.slice(shift).concat(list.slice(0, shift));
            return own ? [own].concat(list) : list;
        },

        // done(data | null): data — объект фильма/сериала из Alloha
        get: function (card, done) {
            if (!card || !card.id) return done(null);
            var key = (isSeries(card) ? 'tv' : 'movie') + card.id;
            if (key in this.mem) return done(this.mem[key]);
            if (this.wait[key]) return this.wait[key].push(done);
            this.wait[key] = [done];

            var self = this;
            var cats = isSeries(card) ? ['serial', 'tv-show', 'anime-serial'] : ['movie', 'anime'];
            var tokens = this.tokens();
            var finish = function (data) {
                self.mem[key] = data;
                var list = self.wait[key] || [];
                delete self.wait[key];
                list.forEach(function (fn) { try { fn(data); } catch (e) { } });
            };

            var ask = function (ci, ti) {
                if (ci >= cats.length) return finish(null);
                if (ti >= tokens.length) return finish(null);
                var xhr = new XMLHttpRequest();
                xhr.open('GET', self.URL + '/v2/movies/tmdb/' + card.id + '?category=' + cats[ci], true);
                xhr.timeout = 10000;
                xhr.setRequestHeader('Authorization', 'Bearer ' + tokens[ti]);
                xhr.setRequestHeader('Accept', 'application/json');
                xhr.onload = function () {
                    if (xhr.status === 404) return ask(ci + 1, ti);
                    if (xhr.status === 401 || xhr.status === 403 || xhr.status === 429) return ask(ci, ti + 1);
                    if (xhr.status !== 200) return finish(null);
                    try {
                        var json = JSON.parse(xhr.responseText);
                        if (json && json.data) finish(json.data);
                        else ask(ci + 1, ti);
                    } catch (e) { finish(null); }
                };
                xhr.onerror = xhr.ontimeout = function () { ask(ci, ti + 1); };
                xhr.send();
            };
            ask(0, 0);
        },

        reset: function () { this.mem = {}; }
    };

    // Страница онлайна остаётся родной страницей Lampac: источники, озвучки, сезоны,
    // запуск серий — всё его. Мы только перестраиваем вид: сверху обложка (кадр +
    // логотип или трейлер), название, рейтинги, описание, ряд выбора источника,
    // сортировки и вида, выбор сезона и озвучки, а серии — сеткой или списком.
    // Рейтинги IMDb, Rotten Tomatoes и Кинопоиска. Сервер не трогаем: OMDb и неофициальный
    // API Кинопоиска отвечают браузеру напрямую, ключи пользователь вводит в настройках.
    // ID для них даёт TMDB (imdb_id) и сам Lampac (kinopoisk_id приходит в object.movie)
    var Ratings = {
        KEY: 'mobui_ratings_v3',
        // Все рейтинги, которые умеем показывать, в постоянном порядке
        LIST: [
            { id: 'imdb', name: 'IMDb', label: 'IMDb' },
            { id: 'rt', name: 'Rotten Tomatoes', label: 'RottenTomatoes' },
            { id: 'rtu', name: 'rate_rtu', label: 'RT Audience' },
            { id: 'kp', name: 'rate_kp', label: 'KinoPoisk' },
            { id: 'mc', name: 'Metacritic', label: 'Metacritic' },
            { id: 'trakt', name: 'Trakt', label: 'Trakt' },
            { id: 'lb', name: 'Letterboxd', label: 'Letterboxd' },
            { id: 'tmdb', name: 'TMDB', label: 'TMDB' }
        ],

        // По умолчанию: для русского интерфейса — с Кинопоиском, иначе — с Metacritic
        chosen: function () {
            var v = Lampa.Storage.get('mobui_rates', '');
            if (typeof v === 'string' && v) { try { v = JSON.parse(v); } catch (e) { v = null; } }
            if (Array.isArray(v) && v.length) return v.slice(0, 4);
            return Lampa.Storage.get('language', 'ru') === 'ru' ? ['imdb', 'rt', 'kp'] : ['imdb', 'rt', 'mc'];
        },

        // Выбор в настройках: список с флажками, не больше 4
        pick: function (onDone) {
            var self = this;
            var sel = this.chosen();
            var items = this.LIST.map(function (r) {
                return { title: r.name.indexOf('rate_') === 0 ? t(r.name) : r.name, id: r.id, checkbox: true, checked: sel.indexOf(r.id) >= 0 };
            });
            Lampa.Select.show({
                title: t('rates'),
                items: items,
                onCheck: function (item, el) {
                    var on = items.filter(function (x) { return x.checked; });
                    if (on.length > 4) {
                        item.checked = false;
                        $(el).toggleClass('selectbox-item--checked', false);
                        Toast.show(t('rates_max'), 'star-16');
                        return;
                    }
                    Lampa.Storage.set('mobui_rates', JSON.stringify(on.map(function (x) { return x.id; })));
                    if (onDone) onDone();
                },
                onBack: function () { Lampa.Controller.toggle('settings_component'); }
            });
        },

        names: function () {
            var map = {};
            this.LIST.forEach(function (r) { map[r.id] = r.name.indexOf('rate_') === 0 ? t(r.name) : r.name; });
            return this.chosen().map(function (id) { return map[id]; }).filter(Boolean).join(', ');
        },
        // Client ID приложения Fluidity на Trakt: публичный, только чтение открытых данных
        TRAKT: 'fcTnU0EXkWqmmjnXZ2cZfr1W7el-7ygFJBK_hKhKJKU',
        TTL: 3 * 24 * 3600 * 1000,

        cache: function () {
            try { return JSON.parse(localStorage.getItem(this.KEY) || '{}') || {}; } catch (e) { return {}; }
        },

        save: function (id, data) {
            var c = this.cache();
            c[id] = { t: Date.now(), d: data };
            var keys = Object.keys(c);
            if (keys.length > 300) keys.sort(function (a, b) { return c[a].t - c[b].t; }).slice(0, keys.length - 300).forEach(function (k) { delete c[k]; });
            try { localStorage.setItem(this.KEY, JSON.stringify(c)); } catch (e) { }
        },

        get: function (movie, details, done) {
            var self = this;
            var imdb = movie.imdb_id || (details.external_ids || {}).imdb_id || details.imdb_id || '';
            var omdb = (Lampa.Storage.get('mobui_omdb_key', '') + '').trim();
            var kpKey = (Lampa.Storage.get('mobui_kp_key', '') + '').trim();
            var id = (isSeries(movie) ? 'tv' : 'movie') + movie.id;
            var hit = this.cache()[id];
            var out = hit && Date.now() - hit.t < this.TTL ? $.extend({}, hit.d) : {};
            if (out.imdb || out.rt || out.kp) done(out);

            var pending = 0;
            var finish = function () {
                if (--pending > 0) return;
                self.save(id, out);
                done(out);
            };

            // Trakt — без ключей у пользователя: IMDb, Rotten Tomatoes, Metacritic, Trakt
            if (!out.tr) {
                pending++;
                var kind = isSeries(movie) ? 'shows' : 'movies';
                var hdr = { 'Content-Type': 'application/json', 'trakt-api-version': '2', 'trakt-api-key': self.TRAKT };
                var ratingsOf = function (id) {
                    $.ajax({ url: 'https://api.trakt.tv/' + kind + '/' + encodeURIComponent(id) + '/ratings?extended=all', headers: hdr, dataType: 'json', timeout: 10000 })
                        .done(function (j) {
                            if (!j) return;
                            out.tr = 1;
                            var n = function (o, f) { var v = o && parseFloat(o[f || 'rating']); return isNaN(v) ? 0 : v; };
                            if (n(j.imdb)) out.imdb = n(j.imdb);
                            if (n(j.rotten_tomatoes)) out.rt = Math.round(n(j.rotten_tomatoes));
                            if (n(j.metascore)) out.mc = Math.round(n(j.metascore));
                            if (n(j.trakt)) out.trakt = n(j.trakt);
                            if (n(j.rotten_tomatoes, 'user_rating')) out.rtu = Math.round(n(j.rotten_tomatoes, 'user_rating'));
                            if (n(j.letterboxd)) out.lb = n(j.letterboxd);
                        }).always(finish);
                };
                if (imdb) ratingsOf(imdb);
                else {
                    $.ajax({ url: 'https://api.trakt.tv/search/tmdb/' + movie.id + '?type=' + (isSeries(movie) ? 'show' : 'movie'), headers: hdr, dataType: 'json', timeout: 10000 })
                        .done(function (list) {
                            var it = list && list[0] && (list[0].show || list[0].movie);
                            if (it && it.ids && it.ids.trakt) ratingsOf(it.ids.trakt);
                            else finish();
                        }).fail(function () { finish(); });
                }
            }

            // Alloha — без ключей: Кинопоиск и IMDb
            if (!out.al) {
                pending++;
                Alloha.get(movie, function (data) {
                    var r = data && data.rating;
                    if (r) {
                        out.al = 1;
                        if (parseFloat(r.kp)) out.kp = out.kp || parseFloat(r.kp);
                        if (parseFloat(r.imdb)) out.imdb = out.imdb || parseFloat(r.imdb);
                    }
                    finish();
                });
            }

            if (omdb && imdb && !out.omdb) {
                pending++;
                $.ajax({ url: 'https://www.omdbapi.com/?i=' + encodeURIComponent(imdb) + '&apikey=' + encodeURIComponent(omdb), dataType: 'json', timeout: 10000 })
                    .done(function (j) {
                        if (j && j.Response !== 'False') {
                            out.omdb = 1;
                            var v = parseFloat(j.imdbRating);
                            if (v) out.imdb = v;
                            (j.Ratings || []).forEach(function (x) {
                                if (x.Source === 'Rotten Tomatoes') out.rt = parseInt(x.Value, 10) || 0;
                            });
                        }
                    }).always(finish);
            }

            // kinopoisk_id Lampac дописывает в карточку чуть позже — подождём его
            var tries = 0;
            var kp = function () {
                var kid = movie.kinopoisk_id;
                if (!kid) {
                    if (++tries < 10) return setTimeout(kp, 1000);
                    return finish();
                }
                $.ajax({ url: 'https://kinopoiskapiunofficial.tech/api/v2.2/films/' + encodeURIComponent(kid), headers: { 'X-API-KEY': kpKey }, dataType: 'json', timeout: 10000 })
                    .done(function (j) {
                        if (!j) return;
                        out.kpd = 1;
                        if (j.ratingKinopoisk) out.kp = parseFloat(j.ratingKinopoisk);
                        if (j.ratingImdb && !out.imdb) out.imdb = parseFloat(j.ratingImdb);
                    }).always(finish);
            };
            if (kpKey && !out.kpd) { pending++; kp(); }

            if (!pending && !(out.imdb || out.rt || out.kp)) done(out);
        }
    };

    // Источник данных Lampa для полного списка «Похожие»: category_full берёт карточки отсюда,
    // а открываются они как обычные карточки TMDB
    var RelSource = {
        name: 'mobui_related',
        store: {},
        init: function () {
            try {
                if (Lampa.Api.sources[this.name]) return;
                var self = this;
                Lampa.Api.sources[this.name] = {
                    list: function (params, done, fail) {
                        var items = self.store[params.url] || [];
                        if (!items.length) return fail && fail();
                        done({ results: items, page: 1, total_pages: 1, total_results: items.length });
                    },
                    full: function (params, done, fail) { Lampa.Api.sources.tmdb.full(params, done, fail); },
                    clear: function () { }
                };
            } catch (e) { }
        }
    };

    var Online = {
        init: function () {
            var self = this;

            // Фильтр Lampac нужен, чтобы открывать его меню из своих кнопок
            try {
                var Orig = Lampa.Filter;
                if (Orig && !Orig.mobui) {
                    var Wrapped = function (object) {
                        var f = new Orig(object);
                        if (object) object.mobuiFilter = f;
                        return f;
                    };
                    Wrapped.prototype = Orig.prototype;
                    Wrapped.mobui = true;
                    Lampa.Filter = Wrapped;
                }
            } catch (e) { }

            Lampa.Listener.follow('activity', function (e) {
                if (e.type !== 'start') return;
                // UAFresh — та же наша страница: его данные и плеер, наш вид
                var uaf = e.component === 'uakino_online' && !!e.object;
                var on = (e.component === 'lampac' && e.object && !self.nova()) || uaf;
                document.body.classList.toggle('mobui-onl', !!on);
                document.body.classList.toggle('mobui-uaf', !!uaf);
                if (uaf) e.object.mobuiUaf = true;
                var mv = on ? (e.object.movie || {}) : null;
                Header.setSub(on ? (mv.name || mv.title || mv.original_name || mv.original_title || '') : '');
                if (on) self.attach(e.object);
            });
        },

        attach: function (object) {
            var self = this;
            var root = $(object.activity && object.activity.render ? object.activity.render() : []);
            if (!root.length) return;
            if (object.mobuiOnline) {
                // Lampac при смене источника пересоздаёт страницу: объект новый (копия старого),
                // а наше состояние переезжает вместе с ним
                var old = object.mobuiOnline;
                Object.defineProperty(old, 'obj', { value: object, writable: true, configurable: true, enumerable: false });
                if (old.bg) Bg.set(old.bg);
                if (old.root[0] !== root[0]) {
                    old.root = root;
                    // новая страница собирается заново — снова скелетон, пока не успокоится
                    old.wait = true;
                    old.lastMut = Date.now();
                    old.waitUntil = Date.now() + 4000;
                    old.topUntil = Date.now() + 6000;
                    setTimeout(function () { self.sync(object); }, 4100);
                    this.observe(object);
                }
                return this.sync(object);
            }

            var st = object.mobuiOnline = {
                root: root,
                movie: object.movie || {},
                uaf: !!object.mobuiUaf,
                view: Lampa.Storage.get('mobui_online_view', 'grid'),
                reversed: false,
                desc: {},
                epi: {},
                details: null
            };
            // неперечисляемое: Lampa сохраняет объект страницы в JSON, а это ссылка на него же
            Object.defineProperty(st, 'obj', { value: object, writable: true, configurable: true, enumerable: false });

            st.head = this.header(object);

            // Пока данные не собрались — скелетон, потом всё проявляется разом
            st.wait = true;
            st.waitUntil = Date.now() + 5000;
            // Lampac фокусирует последний просмотренный вариант, и Lampa прокручивает к нему —
            // на телефоне страница открывалась не сверху. Пока человек сам не тронул экран, держим верх
            st.topUntil = Infinity;
            setTimeout(function () { self.sync(object); }, 5100);

            this.observe(object);

            this.details(object);
            this.sync(object);
        },

        observe: function (object) {
            var self = this;
            var st = object.mobuiOnline;
            if (st.watch) st.watch.disconnect();
            var timer;
            st.watch = new MutationObserver(function (records) {
                // свои же правки (шапка, подписи серий) не считаем
                var foreign = false;
                for (var i = 0; i < records.length && !foreign; i++) {
                    var n = records[i].target;
                    if (n.nodeType !== 1) n = n.parentNode;
                    if (records[i].type === 'attributes' && !(n && n.closest && n.closest('.time-line, .uakino-online__thumb'))) continue;
                    if (!n || !n.closest || !n.closest('.mobui-online, .mobui-ep__info, .mobui-ep__tags, .mobui-related')) foreign = true;
                }
                if (!foreign) return;
                st.lastMut = Date.now();
                clearTimeout(timer);
                timer = setTimeout(function () { self.sync(object); }, 60);
            });
            st.watch.observe(st.root[0], { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] });
        },

        // ---------- данные ----------

        details: function (object) {
            var self = this;
            var st = object.mobuiOnline;
            var m = st.movie;
            if (!m.id) return;
            var tv = isSeries(m);
            var method = (tv ? 'tv/' : 'movie/') + m.id + '?append_to_response=' + (tv ? 'content_ratings,aggregate_credits' : 'release_dates,credits') + ',external_ids,recommendations';

            try {
                Lampa.Api.sources.tmdb.get(method, {}, function (json) {
                    st.details = json || {};
                    self.sync(object);
                    self.fillInfo(object);
                    self.fillPeople(object);
                    self.rates(object);
                    self.related(object);
                }, function () { st.details = st.details || {}; self.sync(object); });
            } catch (e) { st.details = {}; }

            Art.get(m, function (art) {
                st.art = art;
                self.fillCover(object);
            });

            if (Lampa.Storage.get('mobui_online_trailer', false) === true || Lampa.Storage.get('mobui_online_trailer', 'false') === 'true') this.trailer(object);
        },

        // «Похожие» после списка: рекомендации TMDB, если их нет — similar. Карточки как на главной
        related: function (object) {
            var self = this;
            var st = object.mobuiOnline;
            var m = st.movie;
            var tv = isSeries(m);
            var method = (tv ? 'tv/' : 'movie/') + m.id;
            var draw = function (list, path) {
                st.relFull = (list || []).slice();
                list = (list || []).filter(function (it) { return it && it.id && it.poster_path; }).slice(0, 20);
                if (!list.length) return;
                var rel = $(
                    '<div class="items-line mobui-related">' +
                        '<div class="items-line__head"><div class="items-line__title"></div><div class="items-line__more selector"></div></div>' +
                        '<div class="items-line__body"><div class="scroll scroll--horizontal"><div class="scroll__content"><div class="scroll__body"></div></div></div></div>' +
                    '</div>'
                );
                var relTitle = t(tv ? 'o_related_tv' : 'o_related');
                rel.find('.items-line__title').text(relTitle);
                rel.find('.items-line__more').text(t('more'));
                // «Ещё»: подборка Trakt, за ней рекомендации и похожие из TMDB, без повторов
                onTap(rel.find('.items-line__more'), function () {
                    self.relatedAll(object, st.relFull, function (all) {
                        var key = 'k' + m.id + (tv ? 'tv' : 'mv');
                        RelSource.store[key] = all;
                        Lampa.Activity.push({ url: key, title: relTitle, component: 'category_full', source: RelSource.name, page: 1 });
                    });
                });
                var row = rel.find('.scroll__body');
                list.forEach(function (it) {
                    var isTv = !!(it.name || it.first_air_date) && !it.title;
                    if (isTv && !it.original_name) it.original_name = it.name;
                    var card = document.createElement('div');
                    card.className = 'card selector ' + (isTv ? 'card--tv' : 'card--movie');
                    card.innerHTML = '<div class="card__view"><img class="card__img" loading="lazy" alt=""></div><div class="card__title"></div>';
                    card.querySelector('img').src = tmdbImg(it.poster_path, 'w342');
                    card.querySelector('img').onload = function () { card.classList.add('card--loaded'); };
                    card.querySelector('.card__title').textContent = it.title || it.name || '';
                    card.card_data = it;
                    onTap($(card), function () {
                        Lampa.Activity.push({ url: '', component: 'full', id: it.id, method: isTv ? 'tv' : 'movie', card: it, source: 'tmdb' });
                    });
                    row[0].appendChild(card);
                });
                st.rel = rel;
                self.sync(object);
            };
            var rec = (st.details && st.details.recommendations && st.details.recommendations.results) || [];
            var tmdbSimilar = function () {
                try {
                    Lampa.Api.sources.tmdb.get(method + '/similar', {}, function (json) {
                        var sim = (json && json.results) || [];
                        draw(sim.length > rec.length ? sim : rec, method + (sim.length > rec.length ? '/similar' : '/recommendations'));
                    }, function () { draw(rec, method + '/recommendations'); });
                } catch (e) { draw(rec, method + '/recommendations'); }
            };
            var fallback = function () {
                if (rec.length >= 4) return draw(rec, method + '/recommendations');
                tmdbSimilar();
            };
            // Сначала Trakt: подборки у него точнее. Карточки — из TMDB по tmdb id (язык, постер, жанры)
            var kind = tv ? 'shows' : 'movies';
            var hdr = { 'Content-Type': 'application/json', 'trakt-api-version': '2', 'trakt-api-key': Ratings.TRAKT };
            var traktRelated = function (id) {
                $.ajax({ url: 'https://api.trakt.tv/' + kind + '/' + encodeURIComponent(id) + '/related?limit=100', headers: hdr, dataType: 'json', timeout: 10000 })
                    .done(function (list) {
                        var ids = (list || []).map(function (x) { return x && x.ids && x.ids.tmdb; }).filter(Boolean);
                        if (ids.length < 4) return fallback();
                        var got = {}, left = ids.length;
                        ids.forEach(function (tid) {
                            var one = function () { if (--left === 0) {
                                var items = ids.map(function (k) { return got[k]; }).filter(Boolean);
                                if (items.length < 4) fallback(); else draw(items, '');
                            } };
                            try {
                                Lampa.Api.sources.tmdb.get((tv ? 'tv/' : 'movie/') + tid, {}, function (j) { if (j && j.id) got[tid] = j; one(); }, one);
                            } catch (e) { one(); }
                        });
                    })
                    .fail(fallback);
            };
            var imdb = st.details && st.details.external_ids && st.details.external_ids.imdb_id;
            if (imdb) return traktRelated(imdb);
            $.ajax({ url: 'https://api.trakt.tv/search/tmdb/' + m.id + '?type=' + (tv ? 'show' : 'movie'), headers: hdr, dataType: 'json', timeout: 10000 })
                .done(function (r) {
                    var it = r && r[0] && r[0][tv ? 'show' : 'movie'];
                    if (it && it.ids && it.ids.slug) traktRelated(it.ids.slug); else fallback();
                })
                .fail(fallback);
            return;
        },

        // Полный список для «Ещё»: что было в ряду + рекомендации и похожие TMDB
        relatedAll: function (object, first, done) {
            var st = object.mobuiOnline;
            var tv = isSeries(st.movie);
            var method = (tv ? 'tv/' : 'movie/') + st.movie.id;
            var seen = {}, all = [];
            var add = function (arr) {
                (arr || []).forEach(function (it) {
                    if (!it || !it.id || !it.poster_path || seen[it.id] || it.id === st.movie.id) return;
                    seen[it.id] = 1;
                    it.source = 'tmdb';
                    all.push(it);
                });
            };
            add(first);
            add(st.details && st.details.recommendations && st.details.recommendations.results);
            if (st.relSimilar) { add(st.relSimilar); return done(all); }
            var fin = function (json) { st.relSimilar = (json && json.results) || []; add(st.relSimilar); done(all); };
            try { Lampa.Api.sources.tmdb.get(method + '/similar', {}, fin, function () { fin(null); }); } catch (e) { fin(null); }
        },

        // Язык трейлера из настроек: «как в интерфейсе» или конкретный; запасной — английский
        trailerLang: function () {
            var v = Lampa.Storage.get('mobui_trailer_lang', 'auto');
            if (v === 'auto' || !v) v = Lampa.Storage.get('language', 'ru') || 'ru';
            return v;
        },

        trailer: function (object) {
            var self = this;
            var st = object.mobuiOnline;
            var m = st.movie;
            var lang = this.trailerLang();
            var done = function () { st.trailerDone = true; self.sync(object); };
            // TMDB отдаёт ролики на языке запроса плюс перечисленные в include_video_language
            var url = (isSeries(m) ? 'tv/' : 'movie/') + m.id + '/videos?include_video_language=' + lang + ',en,null';
            var rank = function (v) {
                var r = 0;
                if (v.iso_639_1 === lang) r += 100;
                else if (v.iso_639_1 === 'en') r += 50;
                if (v.type === 'Trailer') r += 10;
                if (v.official) r += 5;
                return r;
            };
            try {
                Lampa.Api.sources.tmdb.get(url, {}, function (json) {
                    var list = (json.results || []).filter(function (v) { return v.site === 'YouTube' && /trailer|teaser/i.test(v.type || ''); });
                    list.sort(function (a, b) { return rank(b) - rank(a); });
                    if (list[0]) { st.trailer = list[0].key; self.fillCover(object); }
                    done();
                }, done);
            } catch (e) { st.trailerDone = true; }
        },

        // ---------- шапка ----------

        header: function (object) {
            var st = object.mobuiOnline;
            var m = st.movie;
            var tv = isSeries(m);

            var head = $(
                '<div class="mobui-online">' +
                    '<div class="mobui-online__cover">' +
                        '<div class="mobui-online__poster">' +
                            '<img class="mobui-online__img" alt="">' +
                            '<img class="mobui-online__logo" alt="">' +
                            '<div class="mobui-online__badges"></div>' +

                            '<div class="mobui-online__bottom">' +
                                '<div class="mobui-btn mobui-btn--white mobui-online__watch">' + icon('play') + '<span></span></div>' +
                                '<div class="mobui-online__progress"></div>' +
                                '<div class="mobui-online__favs"><div class="mobui-online__fav selector">' + icon('bookmark-16') + '</div></div>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                    '<div class="mobui-online__title"></div>' +
                    '<div class="mobui-online__meta mobui-meta"></div>' +
                    '<div class="mobui-online__rates"></div>' +
                    '<div class="mobui-online__descr"></div>' +
                    '<div class="mobui-online__facts"></div>' +
                    '<div class="mobui-online__crew"></div>' +
                    '<div class="mobui-online__people"></div>' +
                    '<div class="mobui-online__more selector"><span>' + esc(t('o_details')) + '</span><span class="mobui-chevron">' + icon('chevron-right') + '</span></div>' +
                    '<div class="mobui-online__sep"></div>' +
                    '<div class="mobui-online__row">' +
                        '<div class="mobui-online__ctl mobui-online__source selector"><span class="mobui-online__q"></span><span class="mobui-online__name"></span>' + icon('s-chevron') + '</div>' +
                        '<div class="mobui-online__ctl mobui-online__sort selector">' + icon('o-sort') + '<span>' + esc(t('o_reversed')) + '</span></div>' +
                        '<div class="mobui-online__ctl mobui-online__view selector"><i></i><span></span></div>' +
                    '</div>' +
                    '<div class="mobui-online__row mobui-online__row--pick">' +
                        '<div class="mobui-online__pick mobui-online__season selector"><div><small></small><b></b></div>' + icon('s-chevron') + '</div>' +
                        '<div class="mobui-online__pick mobui-online__voice selector"><div><small>' + esc(t('o_voice')) + '</small><b></b></div>' + icon('s-chevron') + '</div>' +
                    '</div>' +
                '</div>'
            );

            // Explorer Lampa дописывает в карточку заглушки («Фильм не найден»), поэтому
            // у сериала берём name, а настоящее название уточняем из TMDB
            head.find('.mobui-online__title').text(tv ? (m.name || m.original_name || '') : (m.title || m.original_title || ''));
            head.find('.mobui-online__descr').text(m.overview || '');
            head.toggleClass('mobui-online--tv', tv);

            var self = this;
            var fav = function () { try { return !!Lampa.Favorite.check(m).book; } catch (e) { return false; } };
            head.find('.mobui-online__fav').toggleClass('on', fav());
            onTap(head.find('.mobui-online__fav'), function () {
                try { Lampa.Favorite.toggle('book', m); } catch (e) { }
                head.find('.mobui-online__fav').toggleClass('on', fav());
                Toast.show(t(fav() ? 'fav_added' : 'fav_removed'), 'bookmark-16');
            });
            onTap(head.find('.mobui-online__more'), function () {
                head.toggleClass('mobui-online--open');
                head.find('.mobui-online__more > span').first().text(t(head.hasClass('mobui-online--open') ? 'less' : 'o_details'));
            });
            onTap(head.find('.mobui-online__source'), function () { self.sources(object); });
            onTap(head.find('.mobui-online__season'), function () { self.pick(object, 'season'); });
            onTap(head.find('.mobui-online__voice'), function () { self.pick(object, 'voice'); });
            onTap(head.find('.mobui-online__sort'), function () {
                st.reversed = !st.reversed;
                self.sync(object);
            });
            onTap(head.find('.mobui-online__view'), function () {
                st.view = st.view === 'grid' ? 'list' : 'grid';
                Lampa.Storage.set('mobui_online_view', st.view);
                self.sync(object);
            });
            onTap(head.find('.mobui-online__watch'), function () {
                if (st.next) st.next.trigger('hover:enter');
            });

            return head;
        },

        fillCover: function (object) {
            var st = object.mobuiOnline;
            var head = st.head;
            var art = st.art || {};
            var m = st.movie;

            if (st.trailer) {
                if (!head.hasClass('mobui-online--trailer')) {
                    head.addClass('mobui-online--trailer');
                    // Трейлер стартует сам, без звука (иначе iOS не даст автозапуск) и без
                    // интерфейса YouTube: плеер выше блока, его верх и низ с надписями обрезаны.
                    // Кадр-обложка лежит сверху, пока видео реально не пошло
                    var key = st.trailer;
                    var origin = encodeURIComponent(location.origin);
                    var box = $('<div class="mobui-online__trailer">' +
                        '<div class="mobui-online__yt"></div>' +
                        '<img class="mobui-online__poster-img" alt="">' +
                        '<div class="mobui-tr__ui">' +
                            '<div class="mobui-tr__bar">' +
                                '<div class="mobui-tr__btn mobui-tr__toggle"><i class="mobui-tr__i-play">' + icon('play') + '</i><i class="mobui-tr__i-pause">' + icon('pause') + '</i></div>' +
                                '<div class="mobui-tr__time"></div>' +
                                '<div class="mobui-tr__btn mobui-tr__sound">' + icon('volume-x') + icon('volume-2') + '</div>' +
                            '</div>' +
                        '</div>' +
                        '<div class="mobui-tr__line"><div></div></div>' +
                    '</div>');
                    var thumb = box.find('img');
                    thumb.on('load', function () {
                        // у некоторых роликов нет maxres — YouTube отдаёт заглушку 120×90
                        if (this.naturalWidth < 200 && /maxres/.test(this.src)) this.src = 'https://i.ytimg.com/vi/' + key + '/hqdefault.jpg';
                    }).on('error', function () { if (/maxres/.test(this.src)) this.src = 'https://i.ytimg.com/vi/' + key + '/hqdefault.jpg'; });
                    thumb.attr('src', 'https://i.ytimg.com/vi/' + key + '/maxresdefault.jpg');

                    // Плеер ровно по блоку 16:9. В Lampa стоит <meta name="referrer" content="never">,
                    // а без referrer YouTube отвечает ошибкой 153 — referrerpolicy на самом iframe
                    var frame = $('<iframe referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture" frameborder="0"></iframe>');
                    // nocookie: без рекламы перед роликом (обычный youtube.com её крутит — под обложкой это выглядело как долгая загрузка)
                    frame.attr('src', 'https://www.youtube-nocookie.com/embed/' + key + '?autoplay=1&mute=1&playsinline=1&controls=0&disablekb=1&fs=0&rel=0&iv_load_policy=3&modestbranding=1&enablejsapi=1&origin=' + origin + '&widget_referrer=' + origin);
                    box.find('.mobui-online__yt').append(frame);
                    head.find('.mobui-online__cover').prepend(box);
                    // верх трейлера — вплотную к низу шапки, сколько бы ни было отступа у списка
                    var dock = function () {
                        // Пока открыт плеер (и экран мог быть повёрнут), страница скрыта — замеры неверные
                        if (document.body.classList.contains('mobui-player-open')) return;
                        var hd = document.querySelector('.mobui-head');
                        var cover = head.find('.mobui-online__cover')[0];
                        if (!hd || !cover || !cover.offsetParent) return;
                        // положение считаем «как при прокрутке в самом верху», чтобы отскок
                        // или прокрученный список не сбрасывали отступ
                        cover.style.marginTop = '0px';
                        var sc = scrollerOf(head[0]);
                        var list = head.closest('.scroll__body')[0];
                        var moved = 0;
                        try { moved = list ? new DOMMatrix(getComputedStyle(list).transform).m42 : 0; } catch (e) { }
                        var top = cover.getBoundingClientRect().top + (sc ? sc.scrollTop : 0) - moved;
                        var gap = top - hd.getBoundingClientRect().bottom;
                        cover.style.marginTop = gap > 0 ? -gap + 'px' : '0px';
                    };
                    st.dock = dock;
                    [0, 300, 1000, 2500].forEach(function (ms) { setTimeout(dock, ms); });
                    window.addEventListener('resize', dock);

                    var send = function (func, args) {
                        try { frame[0].contentWindow.postMessage(JSON.stringify({ event: 'command', func: func, args: args || [] }), '*'); } catch (e) { }
                    };
                    var reloadAt = null, restoreSound = false;
                    var muted = true, started = false, playing = false, acted = 0, hideTimer, resume = null, now = 0, cover = null, COVER = 5.2;
                    // обложка поверх ролика, пока он не дойдёт до until (секунды ролика)
                    var hide = function (from, until) { cover = { until: until || COVER, t: Date.now() }; box.addClass('resuming'); };
                    // Старт и повтор: YouTube гасит свои элементы через ~5 с по часам, а не по ходу ролика.
                    // Пока они на экране, ролик идёт под обложкой на 0,25× — за 5 с проходит ~1,2 с,
                    // а не 5. Потом скорость 1× (её смена элементы не возвращает) и обложка сходит
                    var slow = function () {
                        cover = { slow: true, wall: Date.now() + COVER * 1000, t: Date.now() };
                        box.addClass('resuming');
                        send('setPlaybackRate', [0.25]);
                    };
                    // продолжить: отмотать на 5 с назад и показать ролик ровно с точки паузы
                    var resumeAt = function (at) {
                        var back = Math.max(0, at - COVER);
                        hide(back, Math.max(COVER, at));
                        resume = { at: back, t0: Date.now(), wantSound: !muted || restoreSound, tries: 0 };
                        restoreSound = false;
                        send('seekTo', [back, true]); send('playVideo');
                        watch();
                    };

                    // Слой управления: показывается по тапу, сам прячется через 2,5 с, пока видео идёт;
                    // на паузе остаётся
                    var ui = function (on) {
                        clearTimeout(hideTimer);
                        box.toggleClass('ui', !!on);
                        if (on && playing) hideTimer = setTimeout(function () { box.removeClass('ui'); }, 3000);
                    };
                    var clock = function (sec) {
                        sec = Math.max(0, Math.floor(sec || 0));
                        var h = Math.floor(sec / 3600), mm = Math.floor(sec % 3600 / 60), ss = sec % 60;
                        return (h ? h + ':' + pad2(mm) : mm) + ':' + pad2(ss);
                    };
                    var dur = 0;
                    var setPlaying = function (v) {
                        playing = v;
                        box.toggleClass('paused', !v);
                        if (!v) ui(true);
                    };

                    var onMsg = function (e) {
                        if (!/youtube/.test(e.origin || '')) return;
                        // только свой плеер: у страниц онлайна в истории свои трейлеры
                        if (!frame[0] || e.source !== frame[0].contentWindow) return;
                        var d;
                        try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (er) { return; }
                        var info = d && d.info;
                        if (!info) return;
                        var st0 = info.playerState;
                        if (info.duration) dur = info.duration;
                        // пока ролик идёт под обложкой, для человека это загрузка — шкала стоит
                        // на точке, с которой он увидит видео
                        if (typeof info.currentTime === 'number' && dur) {
                            // первые COVER секунд ролика всегда под обложкой — человек их не видит,
                            // поэтому шкала начинается с момента, когда появилась картинка
                            var shown = reloadAt != null ? reloadAt : cover ? (cover.slow ? 0 : cover.until) : info.currentTime;
                            if (!started && !cover) shown = 0;
                            var vis = Math.max(0, shown), vdur = Math.max(1, dur);
                            box.find('.mobui-tr__time').text(clock(vis) + ' / ' + clock(vdur));
                            box.find('.mobui-tr__line > div').css('width', Math.min(100, vis / vdur * 100) + '%');
                        }
                        // YouTube после старта, продолжения и любой перемотки ~5 с держит поверх ролика
                        // название, логотип и «Ещё видео» и сам их гасит. Всё это время ролик идёт
                        // под обложкой; обложка сходит, когда воспроизведение дошло до cover.until
                        if (typeof info.currentTime === 'number') now = info.currentTime;
                        if (!started && (st0 === 1 || (info.currentTime && info.currentTime > 0.2))) {
                            started = true;
                            playing = true;
                            box.removeClass('idle');
                            if (!cover) slow();
                        }
                        // скорость могла не примениться до первого кадра — повторяем, пока под обложкой
                        if (cover && cover.slow && typeof info.playbackRate === 'number' && info.playbackRate !== 0.25 && Date.now() < cover.wall) send('setPlaybackRate', [0.25]);
                        if (cover && cover.slow && Date.now() >= cover.wall) {
                            send('setPlaybackRate', [1]);
                            cover = null;
                            resume = null;
                            box.addClass('playing').removeClass('resuming');
                        }
                        if (cover && !cover.slow && Date.now() - (cover.t || 0) > 400 && now >= cover.until && now < cover.until + 4) {
                            cover = null;
                            resume = null;
                            box.addClass('playing').removeClass('resuming');
                        }
                        if (typeof st0 === 'number') {
                            if (st0 === 0) {
                                // конец ролика — сначала, так же под обложкой
                                send('seekTo', [0, true]); send('playVideo');
                                slow();
                            }
                            else if (reloadAt != null) { if (st0 === 1) send('pauseVideo'); }
                            else if (Date.now() - acted > 1200 && (st0 === 1 || st0 === 2)) setPlaying(st0 === 1);
                        }
                    };
                    window.addEventListener('message', onMsg);
                    // Обработчик — нативный: при смене источника Lampa пересоздаёт страницу, стирает jQuery-обработчики,
                    // а браузер при переносе шапки перезагружает iframe. Новый плеер начинает с нуля —
                    // продолжаем с того же места: если шёл — сразу, если стоял на паузе — по нажатию «плей»
                    var loads = 0;
                    frame[0].addEventListener('load', function () {
                        loads++;
                        try { frame[0].contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'mobui' }), '*'); } catch (e) { }
                        if (loads === 1 || !started) {
                            // замедляем ещё до первого кадра, чтобы под обложкой ушло как можно меньше ролика
                            send('setPlaybackRate', [0.25]);
                            send('playVideo');
                            return;
                        }
                        var at = now;
                        restoreSound = restoreSound || !muted;
                        cover = null; resume = null;
                        if (playing && box.hasClass('playing')) { reloadAt = null; resumeAt(at); }
                        else { reloadAt = at; send('pauseVideo'); }
                    });

                    onTap(box.find('.mobui-tr__toggle'), function () {
                        acted = Date.now();
                        if (!started) { send('playVideo'); return; }
                        if (playing) { send('pauseVideo'); setPlaying(false); resume = null; }
                        else {
                            setPlaying(true);
                            ui(true);
                            if (box.hasClass('playing')) { var from = reloadAt != null ? reloadAt : now; reloadAt = null; resumeAt(from); }
                            else { send('playVideo'); if (cover && cover.slow) slow(); }
                        }
                    });
                    // iOS иногда не даёт продолжить ролик со звуком: он висит на загрузке под обложкой.
                    // Тогда запускаем без звука и включаем звук, когда пошло; не вышло — снова пауза
                    var watchTimer;
                    var watch = function () {
                        clearTimeout(watchTimer);
                        watchTimer = setTimeout(function () {
                            if (!resume) return;
                            if (now > resume.at + 0.3) { if (resume.wantSound && muted) send('unMute'); return watch(); }
                            resume.tries++;
                            if (resume.tries === 1) { send('mute'); send('playVideo'); return watch(); }
                            if (resume.tries === 2) { send('seekTo', [resume.at, true]); send('playVideo'); return watch(); }
                            resume = null; cover = null;
                            box.removeClass('resuming');
                            setPlaying(false);
                        }, 3000);
                    };
                    onTap(box.find('.mobui-tr__sound'), function () {
                        muted = !muted;
                        send(muted ? 'mute' : 'unMute');
                        box.toggleClass('sound', !muted);
                        ui(true);
                    });
                    onTap(box, function () {
                        if (!started) { acted = Date.now(); send('playVideo'); return; }
                        ui(!box.hasClass('ui'));
                    });

                    // Автозапуск не сработал (экономия энергии и т. п.) — показываем «play»
                    setTimeout(function () { if (!started) { box.addClass('idle paused ui'); } }, 2500);
                    // Страница ушла в историю (открыли карточку, сменили источник) — трейлер на паузу,
                    // вернулись — продолжаем под обложкой
                    var away = false, kicks = 0;
                    var vis = setInterval(function () {
                        if (!document.body.contains(box[0])) { clearInterval(vis); window.removeEventListener('message', onMsg); send('pauseVideo'); return; }
                        // Lampa не прячет страницы из истории, а кладёт новую поверх: смотрим на активную
                        var act = box.closest('.activity');
                        var shown = !!box[0].offsetParent && (!act.length || act.hasClass('activity--active'));
                        // автозапуск мог не пройти, пока страница была под скелетоном — повторяем
                        if (shown && !started && kicks < 6) {
                            kicks++;
                            try { frame[0].contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'mobui' }), '*'); } catch (e) { }
                            send('playVideo');
                        }
                        if (!shown && playing && !away) { away = true; send('pauseVideo'); }
                        else if (shown && away) {
                            away = false;
                            if (box.hasClass('playing')) resumeAt(now); else { send('playVideo'); if (cover && cover.slow) slow(); }
                        }
                    }, 700);
                    st.cleanup = function () { clearInterval(vis); window.removeEventListener('message', onMsg); };

                    var book = $('<div class="mobui-online__book selector">' + icon('bookmark-16') + '</div>');
                    head.find('.mobui-online__cover').append($('<div class="mobui-online__actions"></div>').append(head.find('.mobui-online__watch')).append(book));
                    var fav = function () { try { return Lampa.Favorite.check(m).book; } catch (e) { return false; } };
                    book.toggleClass('on', !!fav());
                    onTap(book, function () {
                        try { Lampa.Favorite.toggle('book', m); } catch (e) { }
                        book.toggleClass('on', !!fav());
                        Toast.show(t(fav() ? 'fav_added' : 'fav_removed'), 'bookmark-16');
                    });
                }
                return;
            }

            var img = head.find('.mobui-online__img');
            var logo = head.find('.mobui-online__logo');
            var list = art.backdrops && art.backdrops.length ? art.backdrops : (m.backdrop_path ? [m.backdrop_path] : []);
            if (list.length && !img.attr('src')) {
                img.on('load', function () { img.addClass('loaded'); });
                img.attr('src', tmdbImg(list[0], 'w780'));
                // Меш-градиент фона — из той же обложки
                st.bg = tmdbImg(list[0], 'w500');
                Bg.set(st.bg);
            }
            if (art.logo && !logo.attr('src')) {
                logo[0].crossOrigin = 'anonymous';
                logo.on('load', function () {
                    try { if (Art.isDark(logo[0])) logo.addClass('mobui-wide-logo--light'); } catch (e) { }
                    logo.addClass('loaded');
                });
                logo.on('error', function () {
                    if (logo[0].crossOrigin) { var s = logo.attr('src'); logo[0].removeAttribute('crossorigin'); logo.attr('src', s); }
                });
                logo.attr('src', tmdbImg(art.logo, 'w500'));
            }
        },

        fillInfo: function (object) {
            var st = object.mobuiOnline;
            var d = st.details || {};
            var m = st.movie;
            var tv = isSeries(m);
            var head = st.head;

            // Тип • годы • возраст • длительность
            var year = String(d.first_air_date || d.release_date || m.first_air_date || m.release_date || '').slice(0, 4);
            if (tv && year && d.status && !/ended|canceled/i.test(d.status)) year += '-';
            else if (tv && year && d.last_air_date && d.last_air_date.slice(0, 4) !== year.slice(0, 4)) year += '–' + d.last_air_date.slice(0, 4);

            var pg = '';
            try { pg = Lampa.Api.sources.tmdb.parsePG(d) || ''; } catch (e) { }
            var run = tv ? ((d.episode_run_time || [])[0] || (d.last_episode_to_air || {}).runtime) : d.runtime;

            head.find('.mobui-online__meta').html(metaLine([t(tv ? 'series' : 'movie'), year, pg, run ? run + t('o_min') : '']));
            if (d.name || d.title) head.find('.mobui-online__title').text(d.name || d.title);
            if (d.overview) head.find('.mobui-online__descr').text(d.overview);
            this.moreToggle(object);

            this.drawRates(object);
            this.moreToggle(object);
        },

        // «Ещё» нужен, если описание не влезает или есть кого показать в составе
        moreToggle: function (object) {
            var head = object.mobuiOnline.head;
            var long = head.find('.mobui-online__descr').text().length > 120;
            head.find('.mobui-online__more').toggle(long || head.find('.mobui-online__person').length > 0);
        },

        // Режиссёр (у сериала — создатель) и главные актёры: показываются, когда описание раскрыто
        fillPeople: function (object) {
            var st = object.mobuiOnline;
            var d = st.details || {};
            var tv = isSeries(st.movie);
            var head = st.head;

            // Бюджет и сборы (у фильмов; TMDB даёт их в долларах)
            var money = function (v) {
                if (!v) return '';
                if (v >= 1e9) return '$' + (v / 1e9).toFixed(v >= 1e10 ? 0 : 1).replace('.0', '') + ' млрд';
                return '$' + Math.round(v / 1e6) + ' млн';
            };
            var facts = [];
            if (!tv && d.budget) facts.push([t('o_budget'), money(d.budget)]);
            if (!tv && d.revenue) facts.push([t('o_revenue'), money(d.revenue)]);
            head.find('.mobui-online__facts').html(facts.map(function (f) {
                return '<div class="mobui-online__rate mobui-online__fact"><b>' + esc(f[1]) + '</b><small>' + esc(f[0]) + '</small></div>';
            }).join(''));

            var pill = function (p) {
                var el = $(
                    '<div class="mobui-person mobui-person--sm mobui-online__person selector">' +
                        '<div class="mobui-person__photo"></div>' +
                        '<div class="mobui-person__body"><div class="mobui-person__name"></div><div class="mobui-person__roles mobui-meta"></div></div>' +
                    '</div>'
                );
                el.find('.mobui-person__name').text(p.name);
                el.find('.mobui-person__roles').text(p.role || '').toggle(!!p.role);
                if (p.photo) el.find('.mobui-person__photo').append($('<img alt="">').attr('src', tmdbImg(p.photo, 'w185')));
                else el.find('.mobui-person__photo').text((p.name || '?').charAt(0));
                onTap(el, function () {
                    Lampa.Activity.push({ url: '', title: p.name, component: 'actor', id: p.id, source: 'tmdb' });
                });
                return el;
            };

            // Режиссёр (у сериала — создатели) — отдельно
            var crew = [];
            if (tv) (d.created_by || []).slice(0, 2).forEach(function (p) { crew.push({ id: p.id, name: p.name, photo: p.profile_path }); });
            else ((d.credits && d.credits.crew) || []).filter(function (p) { return p.job === 'Director'; }).slice(0, 2).forEach(function (p) {
                crew.push({ id: p.id, name: p.name, photo: p.profile_path });
            });
            var crewBox = head.find('.mobui-online__crew').empty();
            if (crew.length) {
                crewBox.append('<div class="mobui-online__label">' + esc(t(tv ? 'o_creator' : 'o_director')) + '</div>');
                var cr = $('<div class="mobui-online__strip"></div>');
                crew.forEach(function (p) { cr.append(pill(p)); });
                crewBox.append(cr);
            }

            // Актёры — строкой ниже
            var cast = tv ? ((d.aggregate_credits && d.aggregate_credits.cast) || []) : ((d.credits && d.credits.cast) || []);
            var box = head.find('.mobui-online__people').empty();
            if (cast.length) {
                box.append('<div class="mobui-online__label">' + esc(t('o_cast')) + '</div>');
                var row = $('<div class="mobui-online__strip"></div>');
                cast.slice(0, 12).forEach(function (p) {
                    var role = tv ? ((p.roles || [])[0] || {}).character : p.character;
                    row.append(pill({ id: p.id, name: p.name, role: role, photo: p.profile_path }));
                });
                box.append(row);
            }
            this.moreToggle(object);
        },

        // Рейтинги: TMDB сразу, IMDb / Rotten Tomatoes / Кинопоиск — когда придут
        rates: function (object) {
            var self = this;
            var st = object.mobuiOnline;
            Ratings.get(st.movie, st.details || {}, function (r) {
                st.rates = r;
                self.drawRates(object);
            });
        },

        drawRates: function (object) {
            var st = object.mobuiOnline;
            var d = st.details || {};
            var m = st.movie;
            var r = st.rates || {};
            var out = [];
            var vals = {
                imdb: r.imdb || parseFloat(m.imdb_rating || 0),
                rt: r.rt,
                rtu: r.rtu,
                kp: r.kp || parseFloat(m.kp_rating || 0),
                mc: r.mc,
                trakt: r.trakt,
                lb: r.lb,
                tmdb: parseFloat(d.vote_average || m.vote_average || 0)
            };
            var fmt = function (id, v) {
                if (id === 'rt' || id === 'rtu') return Math.round(v) + '%';
                if (id === 'mc') return String(Math.round(v));
                return v.toFixed(1);
            };
            Ratings.chosen().forEach(function (id) {
                var meta = Ratings.LIST.filter(function (x) { return x.id === id; })[0];
                if (meta && vals[id]) out.push([fmt(id, vals[id]), meta.label]);
            });
            // Меньше трёх из выбранного — добираем следующими доступными по списку
            if (out.length < 3) {
                var have = Ratings.chosen();
                Ratings.LIST.forEach(function (meta) {
                    if (out.length >= 3 || have.indexOf(meta.id) >= 0 || !vals[meta.id]) return;
                    out.push([fmt(meta.id, vals[meta.id]), meta.label]);
                });
            }
            st.head.find('.mobui-online__rates').html(out.slice(0, 4).map(function (x) {
                return '<div class="mobui-online__rate"><b>' + esc(x[0]) + '</b><small>' + esc(x[1]) + '</small></div>';
            }).join('')).toggle(out.length > 0);
        },

        // ---------- выбор источника, сезона, озвучки ----------

        sources: function (object) {
            object = this.cur(object);
            if (object.mobuiOnline && object.mobuiOnline.uaf) return this.uafButton(object, 'source');
            var f = object.mobuiFilter;
            if (!f) return;
            var list = f.get('sort') || [];
            var items = list.map(function (x) {
                var p = srcParse(x.title);
                return { title: p.name, source: x.source, selected: !!x.selected, ghost: x.ghost };
            });

            SelectBox.pick = {
                badges: list.map(function (x) { return srcParse(x.title).q; }),
                dots: list.map(function (x) { return !x.ghost; })
            };
            Lampa.Select.show({
                title: t('o_source'),
                items: items,
                onBack: function () { Lampa.Controller.toggle('content'); },
                onSelect: function (a) {
                    var orig = list.filter(function (x) { return x.source === a.source; })[0] || a;
                    if (orig.selected) return Lampa.Controller.toggle('content');
                    f.onSelect('sort', orig);
                }
            });
        },

        pick: function (object, type) {
            object = this.cur(object);
            if (object.mobuiOnline && object.mobuiOnline.uaf) return type === 'voice' ? this.uafButton(object, 'voice') : this.uafSeason(object);
            var f = object.mobuiFilter;
            if (!f) return;
            var a = (f.get('filter') || []).filter(function (x) { return x.stype === type; })[0];
            if (!a || !a.items) return;

            SelectBox.pick = {};
            Lampa.Select.show({
                title: a.title,
                items: a.items,
                onBack: function () { Lampa.Controller.toggle('content'); },
                onSelect: function (b) {
                    a.items.forEach(function (x) { x.selected = false; });
                    b.selected = true;
                    a.subtitle = b.title;
                    f.onSelect('filter', a, b);
                }
            });
        },

        // ---------- синхронизация с тем, что нарисовал Lampac ----------

        // Nova Plus перерисовывает ту же страницу по-своему: вдвоём получаются дубли,
        // поэтому при включённой Nova наш онлайн не включается
        nova: function () {
            try { return !!(Lampa.Filter && Lampa.Filter.nova_plus_wrapped) && Lampa.Storage.get('nova_plus_enabled', true) !== false; } catch (e) { return false; }
        },

        // Кнопки и колбэки помнят объект страницы на момент создания — берём актуальный
        cur: function (object) {
            return (object && object.mobuiOnline && object.mobuiOnline.obj) || object;
        },

        sync: function (object) {
            object = this.cur(object);
            var st = object.mobuiOnline;
            if (!st) return;
            var root = st.root;
            var head = st.head;
            var body = this.listBody(st);
            if (!body.length) return;

            this.guard(body[0], head[0]);
            if (head[0].parentNode !== body[0] || body[0].firstChild !== head[0]) body.prepend(head);
            var sc = scrollerOf(body[0]);
            if (sc && !sc.mobuiTop) {
                sc.mobuiTop = true;
                var touched = function () { st.topUntil = 0; };
                sc.addEventListener('touchstart', touched, { passive: true });
                sc.addEventListener('wheel', touched, { passive: true });
                sc.addEventListener('scroll', function () {
                    if (Date.now() < (st.topUntil || 0) && sc.scrollTop > 0) sc.scrollTop = 0;
                }, { passive: true });
            }
            if (sc && Date.now() < (st.topUntil || 0) && sc.scrollTop > 0) sc.scrollTop = 0;
            if (st.rel && body[0].lastChild !== st.rel[0]) body.append(st.rel);
            body.toggleClass('mobui-ep--list', st.view === 'list').toggleClass('mobui-ep--grid', st.view !== 'list').toggleClass('mobui-ep--movie', !isSeries(st.movie));

            var m = st.movie;
            var tv = isSeries(m);
            if (st.uaf) this.uafAdapt(body);
            var f = st.uaf ? this.uafFilter(object) : object.mobuiFilter;

            // Источник, сезон, озвучка
            var src = f ? (f.get('sort') || []).filter(function (s) { return s.selected; })[0] : null;
            var filt = f ? (f.get('filter') || []) : [];
            var season = filt.filter(function (x) { return x.stype === 'season'; })[0];
            var voice = filt.filter(function (x) { return x.stype === 'voice'; })[0];

            var sp = srcParse(src ? src.title : '');
            st.srcQ = sp.q;
            head.find('.mobui-online__name').text(src ? sp.name : t('o_source'));
            head.find('.mobui-online__q').text(sp.q).toggle(!!sp.q);
            head.find('.mobui-online__season').toggle(!!season);
            head.find('.mobui-online__voice').toggle(!!voice);
            head.find('.mobui-online__row--pick').toggle(!!(season || voice)).toggleClass('mobui-online__row--one', !(season && voice));
            if (voice) head.find('.mobui-online__voice b').text(voice.subtitle || '');
            if (season) head.find('.mobui-online__season b').text(season.subtitle || '');

            head.find('.mobui-online__view i').html(icon(st.view === 'list' ? 'o-grid' : 'o-list'));
            head.find('.mobui-online__view span').text(t(st.view === 'list' ? 'o_grid' : 'o_list'));
            // Сортировка только у сериала; подпись — что будет по нажатию
            head.find('.mobui-online__sort').toggle(tv);
            head.find('.mobui-online__sort span').text(t(st.reversed ? 'o_original' : 'o_reversed'));

            // Серии
            var items = body.find('.online-prestige--full');
            var seasonNum = season ? parseInt(String(season.subtitle || '').replace(/\D+/g, ''), 10) || 1 : 0;
            // UAFresh не показывает вкладку, если сезон один, — номер есть в данных каждой серии
            if (!seasonNum && tv && st.uaf) {
                var it0 = items.first().data('item') || {};
                seasonNum = parseInt(it0.season, 10) || 1;
            }
            var self = this;
            var watched = 0;
            var next = null, lastSeen = -1;

            items.each(function (i) {
                var el = $(this);
                self.episode(object, el, tv ? seasonNum : 0, i);
                // Отрицательный order: псевдоэлементы списка Lampa (order 0) остаются в конце
                el.css('order', st.reversed ? String(-(i + 1)) : '');
                var es = epState(el);
                var done = es.seen;
                var started = es.pct > 0;
                el.find('.online-prestige__timeline').toggleClass('mobui-started', started && !done);
                if (done) watched++;
                if (done || started) lastSeen = i;
            });

            if (items.length) {
                var target = lastSeen < 0 ? 0 : lastSeen;
                var t0 = items.eq(target);
                if (epState(t0).seen && target + 1 < items.length) t0 = items.eq(target + 1);
                next = t0;
            }
            st.next = next;
            head.find('.mobui-online__season small').text(items.length ? t('o_episodes').replace('{n}', items.length) : '');

            // «Продолжить», если что-то уже смотрели
            var watchLabel = t(lastSeen >= 0 ? 'o_continue' : 'watch');
            if (next && tv) {
                var en = next.data('mobuiEp');
                if (en) watchLabel += ' S' + (seasonNum || 1) + '•E' + en;
            }
            head.find('.mobui-online__watch span').text(watchLabel);
            head.find('.mobui-online__watch').css('visibility', next ? '' : 'hidden');
            head.find('.mobui-online__progress').text(tv && items.length ? t('o_watched').replace('{a}', watched).replace('{b}', items.length).replace('{c}', items.length - watched) : '');

            // Бейджи на обложке: качество, источник, озвучка
            var badges = [];
            var q = st.quality;
            if (q) badges.push(q);
            if (src) badges.push(sp.name);
            if (voice && voice.subtitle) badges.push(voice.subtitle);
            var bhtml = badges.map(function (b) { return badge(b); }).join('');
            if (head.find('.mobui-online__badges').data('h') !== bhtml) head.find('.mobui-online__badges').data('h', bhtml).html(bhtml);

            if (!st.qAsked) {
                st.qAsked = true;
                Quality.get(m, function (qq) { if (qq) { st.quality = qq; self.sync(object); } });
            }

            if (tv && seasonNum && m.id) this.descr(object, seasonNum);
            this.waitState(object, items.length, tv ? seasonNum : 0);
        },

        listBody: function (st) {
            return st.uaf ? st.root.find('.uakino-online__body').first() : st.root.find('.explorer__files-body .scroll__body').first();
        },

        // ---------- UAFresh: его данные и плеер, наш вид ----------
        // Его кнопки и плашки скрыты. Источник, сезон и озвучку читаем с его скрытых кнопок и
        // отдаём в том же виде, что фильтр Lampac; каждую серию перекладываем в разметку Lampac —
        // дальше работают те же шапка, карточки, проценты, «Продолжить», трейлер и «Похожие»
        uafParts: function (object) {
            var body = this.listBody(object.mobuiOnline);
            var filters = body.find('.uakino-online__filters').not('.uakino-online__actions').first().children('.uakino-online__filter');
            var byLabel = function (re) { return filters.filter(function () { return re.test($(this).text()); }).first(); };
            var tabs = body.find('.uakino-online__tabs').not('.uakino-online__ranges').first().children('.uakino-online__filter');
            return {
                source: byLabel(/^\s*Джерело:/),
                voice: byLabel(/^\s*Озвучка:/),
                tabs: tabs,
                quality: $.trim(body.find('.uakino-online__badge--quality').first().text())
            };
        },

        uafFilter: function (object) {
            var p = this.uafParts(object);
            var after = function (el) { return $.trim(String(el.text() || '').replace(/^[^:]*:\s*/, '')); };
            var q = p.quality;
            var qn = 0;
            // подпись UAFresh: «UASerials · 1080p» — качество показываем бейджем
            var name = p.source.length ? after(p.source).split(/\s+[·•]\s+/)[0] : 'UAFresh';
            if (!q && p.source.length) q = (after(p.source).split(/\s+[·•]\s+/)[1] || '');
            qn = /4k|2160/i.test(q) ? 2160 : parseInt(String(q).replace(/\D+/g, ''), 10) || 0;
            return {
                get: function (k) {
                    if (k === 'sort') return [{ title: name + (qn ? ' - ' + qn + 'p' : ''), source: 'uaf', selected: true }];
                    if (k !== 'filter') return [];
                    var out = [];
                    if (p.tabs.length > 1) {
                        var act = p.tabs.filter('.uakino-online__filter--active').first();
                        out.push({ stype: 'season', title: t('o_season'), subtitle: $.trim((act.length ? act : p.tabs.first()).text()), items: [] });
                    }
                    if (p.voice.length) out.push({ stype: 'voice', title: t('o_voice'), subtitle: after(p.voice), items: [] });
                    return out;
                }
            };
        },

        // его же кнопка: откроется его шторка выбора — она в нашем общем стиле
        uafButton: function (object, which) {
            var p = this.uafParts(object);
            var b = which === 'voice' ? p.voice : p.source;
            if (!b.length) return;
            // UAFresh откроет свою шторку через Lampa.Select.show — подменяем её на нашу:
            // название без «· 1080p», качество бейджем, без второй строки; выбор отдаём ему
            var orig = Lampa.Select.show;
            Lampa.Select.show = function (params) {
                Lampa.Select.show = orig;
                try {
                    var list = params.items || [];
                    var qs = [];
                    var items = list.map(function (it) {
                        var parts = String(it.title || '').split(/\s+[·•]\s+/);
                        // качество знают не все источники UAFresh — у остальных «—», чтобы ряд был ровным
                        qs.push(which === 'source' ? (normQuality(parts[1] || '') || '—') : '');
                        var o = $.extend({}, it);
                        o.title = /^торент/i.test(parts[0]) ? t('w_torrents') + ' (UA)' : parts[0];
                        o.subtitle = '';
                        o.mobuiOrig = it;
                        return o;
                    });
                    SelectBox.pick = which === 'source' ? { badges: qs } : {};
                    var onSelect = params.onSelect;
                    return orig.call(this, $.extend({}, params, {
                        title: t(which === 'source' ? 'o_source' : 'o_voice'),
                        items: items,
                        onSelect: function (a) { return onSelect && onSelect(a.mobuiOrig || a); }
                    }));
                } catch (e) { return orig.apply(this, arguments); }
            };
            b.trigger('hover:enter');
            // если UAFresh шторку не открыл — возвращаем как было
            setTimeout(function () { if (Lampa.Select.show !== orig) Lampa.Select.show = orig; }, 1500);
        },

        uafSeason: function (object) {
            var tabs = this.uafParts(object).tabs;
            if (tabs.length < 2) return;
            var items = tabs.map(function (i) {
                var el = $(this);
                return { title: $.trim(el.text()), selected: el.hasClass('uakino-online__filter--active'), index: i };
            }).get();
            SelectBox.pick = {};
            Lampa.Select.show({
                title: t('o_season'),
                items: items,
                onBack: function () { Lampa.Controller.toggle('content'); },
                onSelect: function (a) {
                    Lampa.Controller.toggle('content');
                    tabs.eq(a.index).trigger('hover:enter');
                }
            });
        },

        uafAdapt: function (body) {
            body.find('.uakino-online__item').each(function () {
                var el = $(this);
                var it = el.data('item') || {};
                if (!el.hasClass('online-prestige')) {
                    el.addClass('online-prestige online-prestige--full');
                    el.prepend('<div class="online-prestige__img"><img alt=""></div>');
                    el.append('<div class="online-prestige__timeline"></div>' +
                        '<div class="mobui-uaf-raw"><span class="online-prestige__episode-number"></span><span class="online-prestige__title"></span>' +
                        '<span class="online-prestige__time"></span><span class="online-prestige__quality"></span></div>');
                }
                // кадр: UAFresh кладёт фон в .uakino-online__thumb (сначала задник, потом кадр серии из TMDB)
                var bg = String(el.find('.uakino-online__thumb').css('background-image') || '');
                var m = bg.match(/url\(["']?([^"')]+)["']?\)/);
                if (m && el.data('uafBg') !== m[1]) {
                    el.data('uafBg', m[1]);
                    var pic = el.find('.online-prestige__img > img')[0];
                    if (pic) {
                        pic.mobuiHd = false;
                        // у Lampac кадр проявляется по классу «загружен» — ставим его сами
                        pic.onload = function () { $(pic).parent().addClass('online-prestige__img--loaded'); };
                        pic.src = m[1];
                        if (pic.complete && pic.naturalWidth) $(pic).parent().addClass('online-prestige__img--loaded');
                    }
                }
                el.find('.online-prestige__episode-number').text(it.episode || '');
                el.find('.online-prestige__title').text($.trim(String(el.find('.uakino-online__title').text() || '')
                    .replace(/^\d+\.\s*/, '')
                    .replace(/^(серія|серия|епізод|эпизод|episode)\s*\d+\s*(?:[·•:.\-–—]\s*|$)/i, '')));
                // шкала Lampa: переносим к себе (Lampa обновляет тот же элемент)
                var tl = el.find('.uakino-online__timeline').children();
                if (tl.length) el.find('.online-prestige__timeline').first().append(tl);
                var raw = el.find('.mobui-uaf-raw');
                if (el.hasClass('uakino-online__item--viewed')) { if (!raw.find('.online-prestige__viewed').length) raw.append('<span class="online-prestige__viewed"></span>'); }
                else raw.find('.online-prestige__viewed').remove();
            });
        },

        // Lampa очищает список через body.innerHTML = '' — шапка выпадала и возвращалась,
        // а iframe трейлера при этом перезапускался. Очистка этого списка шапку не трогает
        guard: function (el, keep) {
            if (el.mobuiGuard) return;
            var desc = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
            if (!desc || !desc.set) return;
            el.mobuiGuard = true;
            // UAFresh чистит список через jQuery .empty() — это textContent = ''
            var tdesc = Object.getOwnPropertyDescriptor(Node.prototype, 'textContent');
            if (tdesc && tdesc.set) {
                try {
                    Object.defineProperty(el, 'textContent', {
                        configurable: true,
                        get: function () { return tdesc.get.call(this); },
                        set: function (v) {
                            if (v !== '' || keep.parentNode !== this) return tdesc.set.call(this, v);
                            var n = this.firstChild;
                            while (n) {
                                var next = n.nextSibling;
                                if (n !== keep) this.removeChild(n);
                                n = next;
                            }
                        }
                    });
                } catch (e) { }
            }
            try {
                Object.defineProperty(el, 'innerHTML', {
                    configurable: true,
                    get: function () { return desc.get.call(this); },
                    set: function (v) {
                        if (v !== '' || keep.parentNode !== this) return desc.set.call(this, v);
                        var n = this.firstChild;
                        while (n) {
                            var next = n.nextSibling;
                            if (n !== keep) this.removeChild(n);
                            n = next;
                        }
                    }
                });
            } catch (e) { }
        },

        // Скелетон держим, пока не пришли данные TMDB, серии Lampac и описания сезона.
        // Пустой ответ или ошибка Lampac — тоже ответ; дольше 5 секунд не ждём
        waitState: function (object, count, season) {
            var st = object.mobuiOnline;
            if (!st.wait) return;
            var body = this.listBody(st);
            // ответ — любые карточки Lampac (в том числе папки-подборки) или «пусто»
            var answered = count > 0 || body.find('.online-prestige, .online-empty, .onl-online-empty, .uakino-online__empty').length > 0;
            var trailerOn = Lampa.Storage.get('mobui_online_trailer', false) === true || Lampa.Storage.get('mobui_online_trailer', 'false') === 'true';
            var ready = st.details && answered && (!season || !count || (st.seasonDone && st.seasonDone[season])) && (!trailerOn || st.trailerDone);
            // Lampac перерисовывает список несколько раз подряд — ждём, пока он успокоится
            var quiet = Date.now() - (st.lastMut || 0);
            if (ready && quiet < 350 && Date.now() < st.waitUntil) {
                var self = this;
                clearTimeout(st.quietTimer);
                st.quietTimer = setTimeout(function () { self.sync(object); }, 360 - quiet);
                ready = false;
            }
            if (!ready && Date.now() < st.waitUntil) {
                // Скелетон — рядом со списком, а не в нём: Lampac очищает список при перерисовке
                var holder = st.uaf ? body.parent() : st.root.find('.explorer__files-body').first();
                if (!st.skel || !st.skel.parent().length) {
                    st.skel = st.skel || this.skeleton(object);
                    holder.prepend(st.skel);
                }
                body.addClass('mobui-onl-wait');
                return;
            }
            st.wait = false;
            if (st.skel) st.skel.remove();
            if (st.dock) setTimeout(st.dock, 0);
            body.removeClass('mobui-onl-wait').addClass('mobui-onl-in');
            setTimeout(function () { body.removeClass('mobui-onl-in'); }, 400);
        },

        skeleton: function (object) {
            var st = object.mobuiOnline;
            var tv = isSeries(st.movie);
            var b = function (cls) { return '<div class="mobui-skel__b ' + (cls || '') + '"></div>'; };
            var ep = '';
            for (var i = 0; i < 3; i++) {
                ep += st.view === 'list'
                    ? '<div class="mobui-skel__ep mobui-skel__ep--list">' + b('mobui-skel__thumb') + '<div class="mobui-skel__col">' + b('mobui-skel__w40') + b('mobui-skel__w60') + b('mobui-skel__w90') + b('mobui-skel__w70') + '</div></div>'
                    : '<div class="mobui-skel__ep">' + b('mobui-skel__frame') + b('mobui-skel__w40') + b('mobui-skel__w60') + b('mobui-skel__w90') + '</div>';
            }
            return $('<div class="mobui-skel">' +
                b('mobui-skel__cover') +
                b('mobui-skel__title') + b('mobui-skel__w40 mobui-skel__sm') +
                '<div class="mobui-skel__row">' + b('mobui-skel__rate') + b('mobui-skel__rate') + b('mobui-skel__rate') + '</div>' +
                b('mobui-skel__w90') + b('mobui-skel__w70') +
                '<div class="mobui-skel__row">' + b('mobui-skel__ctl mobui-skel__grow') + (tv ? b('mobui-skel__ctl') : '') + b('mobui-skel__ctl') + '</div>' +
                (tv ? '<div class="mobui-skel__row">' + b('mobui-skel__pick mobui-skel__season') + b('mobui-skel__pick mobui-skel__grow') + '</div>' : '') +
                ep +
            '</div>');
        },

        // Одна серия (или у фильма — один вариант озвучки): кадр с лейблами S•E и длительностью,
        // под ним качество, рейтинг, дата • длительность, название и описание
        episode: function (object, el, season, index) {
            var st = object.mobuiOnline;
            var num = parseInt(el.find('.online-prestige__episode-number').first().text(), 10) || (season ? index + 1 : 0);

            // Lampac берёт кадры TMDB шириной 300px — на ретине мыло. Берём 780
            var pic = el.find('.online-prestige__img > img')[0];
            if (pic && pic.src && /\/t\/p\/w300\//.test(pic.src) && !pic.mobuiHd) {
                pic.mobuiHd = true;
                var low = pic.src;
                var hd = new Image();
                hd.onload = function () { pic.src = hd.src; };
                hd.src = low.replace('/t/p/w300/', '/t/p/w780/');
            }
            var key = season + ':' + num;

            if (!el.hasClass('mobui-ep')) {
                el.addClass('mobui-ep');
                var img = el.find('.online-prestige__img');
                img.append('<div class="mobui-ep__tags">' +
                    '<div class="mobui-ep__ttop"><span class="mobui-badge mobui-ep__se"></span><span class="mobui-ep__eye">' + icon('eye') + '</span></div>' +
                    '<div class="mobui-ep__tbot"><div class="mobui-ep__trow"><span class="mobui-badge mobui-ep__pct"></span><span class="mobui-badge mobui-ep__time"></span></div><div class="mobui-ep__ibar"><div></div></div></div>' +
                '</div>');
                el.find('.online-prestige__timeline').appendTo(img);
                $('<div class="mobui-ep__info">' +
                    '<div class="mobui-ep__top"><div class="mobui-ep__badges"></div><div class="mobui-ep__date"></div></div>' +
                    '<div class="mobui-ep__head"><div class="mobui-ep__title"></div><div class="mobui-ep__seen">' + icon('eye') + '<span>' + esc(t('o_seen')) + '</span></div></div>' +
                    '<div class="mobui-ep__descr"></div>' +
                    '<div class="mobui-ep__state"></div>' +
                  '</div>').insertAfter(img);
            }

            // Сколько посмотрено: шкала Lampa лежит в .time-line, просмотренные помечены значком
            var es = epState(el);
            var seen = es.seen, pct = es.pct;
            // У фильма нет «просмотрено» — это для серий
            if (!season) { seen = false; if (pct >= 95) pct = 0; }

            var e = st.epi[key] || {};
            var stamp = key + '|' + !!st.desc[key] + '|' + !!st.epi[key] + '|' + !!st.details + '|' + (st.srcQ || '') + '|' + seen + '|' + Math.round(pct);
            if (el.data('mobuiKey') === stamp) return;
            el.data('mobuiKey', stamp).data('mobuiEp', num);

            var isMovie = !isSeries(st.movie);
            var title = el.find('.online-prestige__title').text();
            var rawTitle = title;
            if (isMovie) title = voiceName(title);
            var time = String(el.find('.online-prestige__time').text() || '').trim();
            var quality = (isMovie && normQuality(rawTitle.replace(/^[^\[]*/, ''))) || normQuality(el.find('.online-prestige__quality').text().trim()) || st.srcQ || '';
            var rate = parseFloat(e.vote || el.find('.online-prestige-rate span').first().text() || 0);

            // Длительность: из TMDB, иначе из «чч:мм» Lampac
            var mins = e.run || 0;
            if (!mins && !season) mins = (st.details || {}).runtime || 0;
            if (!mins && time && !/^[0:\s]*$/.test(time)) {
                var tp = time.split(':').map(function (x) { return parseInt(x, 10) || 0; });
                mins = tp[0] * 60 + (tp[1] || 0);
            }

            var date = e.date ? fmtDate(e.date) : '';
            // У фильма — дата выхода из TMDB
            if (!date && isMovie && st.details && st.details.release_date) date = fmtDate(st.details.release_date);
            if (!date) {
                el.find('.online-prestige__info > span').each(function () {
                    var s = $(this).text();
                    if (/\d{4}/.test(s) && s.length < 30) date = s;
                });
            }

            el.find('.mobui-ep__se').text(season && num ? 'S' + season + '•E' + num : '').toggle(!!(season && num));
            el.find('.mobui-ep__time').text(mins ? fmtClock(mins) : '').toggle(!!mins);
            el.find('.mobui-ep__badges').html((quality ? badge(quality) : '') + (rate ? rating(rate.toFixed(1)) : ''));
            el.find('.mobui-ep__date').html(metaLine([date, mins ? fmtDur(mins) : '']));
            el.find('.mobui-ep__title').text(title);
            var d = st.desc[key];
            // У фильма вместо описания серии — слоган
            if (!d && isMovie && st.details && st.details.tagline) d = st.details.tagline;
            el.find('.mobui-ep__descr').text(d || '').toggle(!!d);

            var state = el.find('.mobui-ep__state');
            if (seen) state.empty();
            else if (pct > 0) {
                var left = mins ? Math.max(1, Math.round(mins * (100 - pct) / 100)) : 0;
                state.html('<div class="mobui-ep__bar"><div style="width:' + Math.min(100, pct) + '%"></div></div>' +
                    (left ? '<span class="mobui-ep__left">' + esc(t('o_left').replace('{n}', fmtDur(left))) + '</span>' : ''));
            } else state.empty();
            // В сетке та же шкала — на кадре, под временем
            var started = !seen && pct > 0;
            el.find('.mobui-ep__pct').text(started ? Math.round(pct) + '%' : '').toggle(started);
            el.find('.mobui-ep__eye').toggle(started);
            el.find('.mobui-ep__ibar').toggle(started).children().css('width', Math.min(100, pct) + '%');
            el.toggleClass('mobui-ep--seen', seen).toggleClass('mobui-ep--started', started);
        },

        descr: function (object, season) {
            var st = object.mobuiOnline;
            st.seasonsAsked = st.seasonsAsked || {};
            if (st.seasonsAsked[season]) return;
            st.seasonsAsked[season] = true;
            var self = this;
            try {
                Lampa.Api.sources.tmdb.get('tv/' + st.movie.id + '/season/' + season, {}, function (json) {
                    st.seasonDone = st.seasonDone || {};
                    st.seasonDone[season] = true;
                    (json.episodes || []).forEach(function (e) {
                        var k = season + ':' + e.episode_number;
                        if (e.overview) st.desc[k] = e.overview;
                        st.epi[k] = { date: e.air_date || '', vote: e.vote_average || 0, run: e.runtime || 0 };
                    });
                    self.sync(object);
                }, function () {
                    st.seasonDone = st.seasonDone || {};
                    st.seasonDone[season] = true;
                    self.sync(object);
                });
            } catch (e) { }
        }
    };

    // Окно выбора Lampa: кнопка закрытия как у шторки уведомлений
    var SelectBox = {
        init: function () {
            var self = this;
            if (!window.MutationObserver) return;
            new MutationObserver(function () {
                if (document.body.classList.contains('selectbox--open')) self.decorate();
                else self.pick = null;
            }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
        },

        decorate: function () {
            var self = this;
            var box = $('.selectbox').eq(0);

            // Пункты и замки могут дорисовываться уже после открытия
            if (box.length && !this.watch) {
                this.watch = new MutationObserver(function () {
                    if (document.body.classList.contains('selectbox--open')) self.decorate();
                });
                this.watch.observe(box[0], { childList: true, subtree: true });
            }

            // Рамка отдельным слоем поверх всего: на iOS прокручиваемый список перекрывал правую сторону
            var content = box.find('.selectbox__content');
            if (content.length && !content.children('.mobui-sheet__border').length) content.append('<div class="mobui-sheet__border"></div>');

            var head = box.find('.selectbox__head');
            if (head.length && !head.find('.mobui-sheet__close').length) {
                var btn = $('<div class="mobui-sheet__close">' + icon('close') + '</div>');
                head.append(btn);
                onTap(btn, function () { try { Lampa.Select.close(); } catch (e) { } });
            }

            // Шторки онлайна (источник, сезон, озвучка): выбранный пункт подсвечен и с галочкой,
            // у источника — бейдж качества и точка «работает»
            var pick = this.pick;
            // Любая шторка с одиночным выбором (настройки и пр.) — в том же виде, что шторки онлайна
            // Кроме списков с картинками (плейлист плеера): там текущая серия не выделяется плашкой — его перерисуем отдельно
            if (!pick && box.find('.selectbox-item').length && !box.find('.selectbox-item__checkbox').length && !box.find('.selectbox-item img').length) pick = {};
            box.toggleClass('mobui-select--pick', !!pick);
            if (pick) {
                box.find('.selectbox-item').each(function (i) {
                    var el = $(this);
                    if (el.data('mobuiPick')) return;
                    el.data('mobuiPick', 1);
                    var q = pick.badges && pick.badges[i];
                    if (q) el.find('.selectbox-item__title').prepend(badge(q, 'mobui-select__q'));
                    if (pick.dots) {
                        el.append('<i class="mobui-dot"></i>');
                        el.toggleClass('mobui-off', !pick.dots[i]);
                    }
                    el.append('<i class="mobui-select__check">' + icon('circle-check') + '</i>');
                });
            }

            // Флажки — как в редакторе меню, замок — из Lucide
            box.find('.selectbox-item__checkbox').each(function () {
                if (!this.querySelector('svg')) this.innerHTML = icon('checkbox-on') + icon('checkbox-off');
            });
            box.find('.selectbox-item__lock').each(function () {
                if (!this.getAttribute('data-mobui')) {
                    this.setAttribute('data-mobui', '1');
                    this.innerHTML = icon('lock');
                }
            });
        }
    };

    // Долгое нажатие на карточку: пока палец держит её, карточка чуть увеличивается
    // и отбрасывает тень — видно, что сейчас откроется меню действий
    var CardPress = {
        init: function () {
            var timer, card = null, sx = 0, sy = 0;
            var opt = { capture: true, passive: true };

            var release = function () {
                clearTimeout(timer);
                if (card) card.classList.remove('mobui-press');
                card = null;
            };

            // Серии онлайна: своё долгое нажатие. Lampa отменяет его на любом touchmove,
            // а iOS шлёт их даже от дрожания пальца — меню открывалось через раз
            var lp = null, lpEl = null, eatClick = 0;
            var lpClear = function () { clearTimeout(lp); lp = null; lpEl = null; };
            window.addEventListener('click', function (e) {
                if (Date.now() - eatClick > 800) return;
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();
            }, true);

            document.addEventListener('touchstart', function (e) {
                lpClear();
                var ep = e.target && e.target.closest && e.target.closest('.online-prestige.mobui-ep.selector');
                if (ep) {
                    lpEl = ep;
                    lp = setTimeout(function () {
                        if (!lpEl) return;
                        var el = lpEl;
                        lpClear();
                        el.long_time = Date.now() + 2000; // родной таймер Lampa не сработает повторно
                        eatClick = Date.now();
                        var ev = document.createEvent('Event');
                        ev.initEvent('hover:long', false, true);
                        el.dispatchEvent(ev);
                    }, 550);
                }
                release();
                var t = e.target && e.target.closest && e.target.closest('.card, .mobui-ep');
                var p = e.touches && e.touches[0];
                if (!t || !p) return;
                sx = p.clientX; sy = p.clientY;
                timer = setTimeout(function () { card = t; t.classList.add('mobui-press'); }, 200);
            }, opt);

            document.addEventListener('touchmove', function (e) {
                var p = e.touches && e.touches[0];
                if (p && (Math.abs(p.clientX - sx) > 10 || Math.abs(p.clientY - sy) > 10)) { release(); lpClear(); }
            }, opt);

            document.addEventListener('touchend', function () { release(); lpClear(); }, opt);
            document.addEventListener('touchcancel', function () { release(); lpClear(); }, opt);
        }
    };

    // Защита от ложных нажатий при прокрутке. iOS отдаёт click, если палец почти
    // не сдвинулся, а также когда касанием останавливают инерцию прокрутки — и карточка
    // открывается сама. Гасим такой click до того, как его увидит Lampa:
    //  - палец за касание сдвинулся больше чем на 10px;
    //  - касание пришлось на прокрутку, которая ещё идёт (инерция), или сразу после свайпа
    var TapGuard = {
        init: function () {
            var sx = 0, sy = 0, moved = false, block = false;
            var lastScroll = 0, lastSwipe = 0, touchEnd = 0;
            var opt = { capture: true, passive: true };

            document.addEventListener('scroll', function () { lastScroll = Date.now(); }, opt);

            document.addEventListener('touchstart', function (e) {
                var p = e.touches && e.touches[0];
                if (!p) return;
                var now = Date.now();
                sx = p.clientX; sy = p.clientY; moved = false;
                block = now - lastScroll < 120 || now - lastSwipe < 300;
            }, opt);

            document.addEventListener('touchmove', function (e) {
                var p = e.touches && e.touches[0];
                if (!p || moved) return;
                if (Math.abs(p.clientX - sx) > 10 || Math.abs(p.clientY - sy) > 10) moved = true;
            }, opt);

            document.addEventListener('touchend', function () {
                touchEnd = Date.now();
                if (moved) { block = true; lastSwipe = touchEnd; }
            }, opt);

            window.addEventListener('click', function (e) {
                if (!block || Date.now() - touchEnd > 700) return;
                // Поля ввода не трогаем: им нужен фокус
                if (e.target && e.target.closest && e.target.closest('input, textarea')) return;
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();
            }, true);
        }
    };

    /* ------------------------------------------------------------------ */
    /* Лента уведомлений (вместо уведомлений CUB)                          */
    /* ------------------------------------------------------------------ */

    // Три вида событий:
    //  1) фильм вышел в качестве (новинки проката и фильмы из закладок);
    //  2) новый сериал вышел в качестве, если его ещё не смотрели;
    //  3) у сериала из истории вышли новые серии после той, на которой остановились.
    // Качество — из того же модуля, что и бейджи на постерах (Alloha + JacRed).
    // Логика новых серий взята из плагина new_episodes (uahorizon26/series)
    var Feed = {
        KEY: 'mobui_feed_v3',
        INFO_KEY: 'mobui_feed_tv',
        TTL: 30 * 60 * 1000,
        GOOD: ['HD', 'FHD', '4K'],
        data: null,
        tvinfo: null,
        busy: false,
        first: true,

        load: function () {
            if (this.data) return;
            try { this.data = JSON.parse(localStorage.getItem(this.KEY) || 'null'); } catch (e) { }
            if (!this.data || !this.data.items) this.data = { items: {}, seen: {}, known: {}, base: false };
            if (!this.data.known) this.data.known = {};
            try { localStorage.removeItem('mobui_feed'); localStorage.removeItem('mobui_feed_v2'); } catch (e) { }
            try { this.tvinfo = JSON.parse(localStorage.getItem(this.INFO_KEY) || '{}') || {}; } catch (e) { this.tvinfo = {}; }
        },

        save: function () {
            var items = this.data.items;
            var keys = Object.keys(items);
            if (keys.length > 60) {
                keys.sort(function (a, b) { return items[b].time - items[a].time; });
                keys.slice(60).forEach(function (k) { delete items[k]; });
            }
            var known = this.data.known, old = Date.now() - 90 * 24 * 3600 * 1000;
            Object.keys(known).forEach(function (k) { if (known[k] < old) delete known[k]; });
            try { localStorage.setItem(this.KEY, JSON.stringify(this.data)); } catch (e) { }
            try { localStorage.setItem(this.INFO_KEY, JSON.stringify(this.tvinfo)); } catch (e) { }
        },

        init: function () {
            var self = this;
            this.load();

            setTimeout(function () { self.refresh(); }, 4000);
            setInterval(function () { self.refresh(); }, 15 * 60 * 1000);

            // После просмотра серии/фильма пересчитываем (просмотренное уходит из ленты)
            try { Lampa.Player.listener.follow('destroy', function () { setTimeout(function () { self.prune(); }, 800); }); } catch (e) { }
        },

        // Карточка без лишнего: хранится в localStorage
        slim: function (c) {
            return {
                id: c.id, title: c.title, name: c.name, original_title: c.original_title, original_name: c.original_name,
                poster_path: c.poster_path, backdrop_path: c.backdrop_path, vote_average: c.vote_average,
                release_date: c.release_date, first_air_date: c.first_air_date, genre_ids: c.genre_ids,
                number_of_seasons: c.number_of_seasons, overview: c.overview || '', source: 'tmdb'
            };
        },

        history: function () {
            try { return Lampa.Favorite.get({ type: 'history' }) || []; } catch (e) { return []; }
        },

        inHistory: function (card) {
            return this.history().some(function (h) { return h.id === card.id && isSeries(h) === isSeries(card); });
        },

        started: function (card) {
            try { return !!Lampa.Timeline.watched(card); } catch (e) { return false; }
        },

        add: function (key, item) {
            var ex = this.data.items[key];
            if (ex) return false;
            item.time = Date.now();
            this.data.items[key] = item;
            return true;
        },

        // Фильм/сериал в качестве — уведомляем один раз и только о том, что появилось
        // после первой проверки (вышел в качестве позже или новинка добавилась в список)
        fresh: function (key, item) {
            var known = this.data.known;
            if (known[key]) return;
            known[key] = Date.now();
            if (this.data.base) this.add(key, item);
        },

        unread: function () {
            var self = this;
            this.load();
            return Object.keys(this.data.items).filter(function (k) { return !self.data.seen[k]; }).length;
        },

        list: function () {
            var items = this.data.items;
            // Новее — выше; найденные за одну проверку: новые серии, потом фильмы, потом сериалы
            var rank = { episode: 0, movie: 1, series: 2, continue: 3 };
            return Object.keys(items).map(function (k) { items[k].key = k; return items[k]; })
                .sort(function (a, b) {
                    var d = Math.floor(b.time / 600000) - Math.floor(a.time / 600000);
                    return d || (rank[a.type] - rank[b.type]) || (b.time - a.time);
                });
        },

        markSeen: function () {
            var self = this;
            Object.keys(this.data.items).forEach(function (k) { self.data.seen[k] = 1; });
            // Старые отметки о прочтении, которых уже нет в ленте, не храним
            Object.keys(this.data.seen).forEach(function (k) { if (!self.data.items[k]) delete self.data.seen[k]; });
            this.save();
            Header.updateBell();
        },

        // Убираем то, что уже смотрят
        prune: function () {
            var self = this;
            var items = this.data.items;
            Object.keys(items).forEach(function (k) {
                var it = items[k];
                if (it.type === 'movie' && self.started(it.card)) delete items[k];
                if (it.type === 'series' && self.inHistory(it.card)) delete items[k];
                if (it.type === 'episode' || it.type === 'continue') {
                    var info = self.tvinfo[it.card.id];
                    var r = info ? self.calc(it.card, info) : null;
                    if (!r) delete items[k];
                    else if (it.type === 'continue') { it.next = r.next; it.n = r.n; }
                }
            });
            this.save();
            Header.updateBell();
        },

        refresh: function () {
            if (this.busy) return;
            this.busy = true;

            var self = this;
            var before = this.unread();
            var jobs = 3;
            var done = function () {
                if (--jobs) return;
                self.busy = false;
                // Первая проверка только запоминает, что уже есть в качестве: это не новость
                self.data.base = true;
                self.save();
                self.prune();
                var now = self.unread();
                if (now > before) self.toast(now - before);
                self.first = false;
            };

            this.movies(done);
            this.series(done);
            this.episodes(done);
        },

        tmdb: function (method, ok) {
            try { Lampa.Api.sources.tmdb.get(method, {}, ok, function () { ok({}); }); }
            catch (e) { ok({}); }
        },

        range: function (days) {
            var d = new Date();
            var to = d.toISOString().slice(0, 10);
            d.setDate(d.getDate() - days);
            return { from: d.toISOString().slice(0, 10), to: to };
        },

        // Ждём качество по списку карточек и добавляем те, что вышли в хорошем
        withQuality: function (cards, onGood, done) {
            var self = this;
            var left = cards.length;
            if (!left) return done();

            cards.forEach(function (card) {
                var finished = false;
                var finish = function () { if (finished) return; finished = true; if (--left === 0) done(); };

                Quality.get(card, function (q) {
                    if (self.GOOD.indexOf(q) >= 0) onGood(card, q);
                    finish();
                });

                // Если качество не нашлось, Quality.get колбэк не вызывает — не ждём вечно
                setTimeout(finish, 20000);
            });
        },

        // 1) Фильмы: новинки за ~4 месяца и фильмы из закладок
        movies: function (done) {
            var self = this;
            var r = this.range(120);
            var method = 'discover/movie?sort_by=popularity.desc&primary_release_date.gte=' + r.from +
                '&primary_release_date.lte=' + r.to + '&vote_count.gte=30';

            this.tmdb(method, function (json) {
                var cards = (json.results || []).slice(0, 12);

                try {
                    ['book', 'wath', 'like'].forEach(function (type) {
                        (Lampa.Favorite.get({ type: type }) || []).forEach(function (c) {
                            if (!isSeries(c) && c.id && !cards.some(function (x) { return x.id === c.id; })) cards.push(c);
                        });
                    });
                } catch (e) { }

                cards = cards.filter(function (c) { return c.poster_path && !self.started(c); }).slice(0, 30);

                self.withQuality(cards, function (card, q) {
                    self.fresh('m' + card.id, { type: 'movie', card: self.slim(card), quality: q });
                }, done);
            });
        },

        // 2) Новые сериалы, которые ещё не смотрели
        series: function (done) {
            var self = this;
            var r = this.range(120);
            var method = 'discover/tv?sort_by=popularity.desc&first_air_date.gte=' + r.from +
                '&first_air_date.lte=' + r.to + '&vote_count.gte=20&without_genres=10763,10764,10767';

            this.tmdb(method, function (json) {
                var cards = (json.results || []).filter(function (c) {
                    return c.poster_path && !self.inHistory(c);
                }).slice(0, 12);

                self.withQuality(cards, function (card, q) {
                    self.fresh('s' + card.id, { type: 'series', card: self.slim(card), quality: q });
                }, done);
            });
        },

        // 3) Новые серии у сериалов из истории
        episodes: function (done) {
            var self = this;
            var list = this.history().filter(isSeries).slice(0, 40);
            var need = list.filter(function (c) {
                var i = self.tvinfo[c.id];
                return !i || Date.now() - i.ts > self.TTL;
            });

            var idx = 0, active = 0;

            var finish = function () {
                list.forEach(function (card) {
                    var info = self.tvinfo[card.id];
                    var r = info ? self.calc(card, info) : null;
                    var last = info ? info.last.s + 'x' + info.last.e : '';

                    // Новая серия — только у сериалов, которые ещё выходят, и только если
                    // она вышла после того, как мы начали следить за сериалом
                    var fresh = r && info.ongoing && info.known && info.known !== last;

                    if (fresh) {
                        delete self.data.items['c' + card.id];
                        self.add('e' + card.id + '_' + last, { type: 'episode', card: self.slim(card), ep: last, next: r.next, n: r.n, last: info.lastEp });
                    }
                    // Иначе, если есть непросмотренные вышедшие серии — «Продолжить просмотр».
                    // Одна запись на сериал: серия в ней обновляется, но заново не всплывает
                    else if (r && !self.data.items['e' + card.id + '_' + last]) {
                        var c = self.data.items['c' + card.id];
                        if (c) { c.next = r.next; c.n = r.n; }
                        else self.add('c' + card.id, { type: 'continue', card: self.slim(card), next: r.next, n: r.n });
                    }
                    else if (!r) delete self.data.items['c' + card.id];

                    if (info) info.known = last;
                });
                done();
            };

            var pump = function () {
                if (idx >= need.length && !active) return finish();
                while (active < 3 && idx < need.length) (function (card) {
                    idx++; active++;
                    self.tmdb('tv/' + card.id, function (j) {
                        if (j && j.last_episode_to_air) {
                            var prev = self.tvinfo[card.id] || {};
                            var le = j.last_episode_to_air;
                            self.tvinfo[card.id] = {
                                ts: Date.now(),
                                known: prev.known,
                                ongoing: !!(j.in_production || /returning|production|planned/i.test(j.status || '')),
                                lastEp: { name: le.name || '', overview: le.overview || '' },
                                last: { s: j.last_episode_to_air.season_number, e: j.last_episode_to_air.episode_number },
                                seasons: (j.seasons || []).filter(function (s) { return s.season_number > 0; })
                                    .map(function (s) { return { n: s.season_number, c: s.episode_count || 0 }; })
                            };
                        }
                        else if (self.tvinfo[card.id]) self.tvinfo[card.id].ts = Date.now();
                        active--;
                        pump();
                    });
                })(need[idx]);
            };

            pump();
        },

        seen: function (titles, s, e) {
            for (var i = 0; i < titles.length; i++) {
                var h = Lampa.Utils.hash([s, s > 10 ? ':' : '', e, titles[i]].join(''));
                var v = Lampa.Timeline.view(h);
                if (v && (v.percent > 0 || v.time > 0)) return true;
            }
            return false;
        },

        // Новое = вышло после последней серии, которую начинали смотреть
        calc: function (card, info) {
            var titles = [];
            [card.original_title, card.original_name, card.name, card.title].forEach(function (t) { if (t && titles.indexOf(t) < 0) titles.push(t); });

            var S = info.seasons.slice().sort(function (a, b) { return a.n - b.n; });
            var L = info.last, ws = 0, we = 0, n = 0, next, i, e;

            for (i = S.length - 1; i >= 0 && !ws; i--) {
                var s = S[i];
                if (s.n > L.s) continue;
                var top = s.n === L.s ? L.e : s.c;
                for (e = top; e >= 1; e--) if (this.seen(titles, s.n, e)) { ws = s.n; we = e; break; }
            }

            if (!ws) return null;
            if (ws === L.s && we >= L.e) return null;

            S.forEach(function (s) {
                if (s.n < ws || s.n > L.s) return;
                var from = s.n === ws ? we : 0, to = s.n === L.s ? L.e : s.c;
                if (to > from) n += to - from;
            });
            if (n < 1) return null;

            var cs = 0;
            S.forEach(function (s) { if (s.n === ws) cs = s.c; });
            if (ws === L.s || we < cs) next = { s: ws, e: we + 1 };
            else {
                next = { s: L.s, e: 1 };
                for (i = 0; i < S.length; i++) if (S[i].n > ws) { next = { s: S[i].n, e: 1 }; break; }
            }

            return { n: n, next: next, last: L };
        },

        // Для листа уведомлений: в том же виде, что раньше давали уведомления Lampa
        elements: function () {
            return this.list().map(function (it) {
                var card = $.extend({}, it.card);
                var el = { card: card, time: it.time, title: card.title || card.name || '', labels: [], method: it.type === 'movie' ? 'movie' : 'tv', text: card.overview || '' };

                if (it.type === 'movie' || it.type === 'series') card.quality = it.quality;

                if (it.type === 'episode') {
                    var one = it.n === 1 && it.last && it.last.name;
                    el.labels = ['S' + it.next.s, 'E' + it.next.e + (one ? ' - ' + it.last.name : it.n > 1 ? ' +' + (it.n - 1) : '')];
                    if (it.n === 1 && it.last && it.last.overview) el.text = it.last.overview;
                }

                if (it.type === 'continue') {
                    el.labels = [t('feed_continue'), 'S' + it.next.s, 'E' + it.next.e];
                }

                return el;
            });
        },

        // Плашка над табами, в стиле плагина
        toast: function (count) {
            var busy = false;
            try { busy = Lampa.Player.opened && Lampa.Player.opened(); } catch (e) { }
            if (busy) return;

            var items = this.list().filter(function (it) { return !Feed.data.seen[it.key]; });
            if (!items.length) return;

            var text;
            if (count === 1) {
                var it = items[0];
                var name = it.card.title || it.card.name || '';
                text = (it.type === 'continue' ? t('feed_continue') : it.type === 'episode' ? (it.n > 1 ? t('feed_episodes') : t('feed_episode')) : it.type === 'movie' ? t('feed_movie') + ' ' + it.quality : t('feed_series') + ' ' + it.quality) + ': ' + name;
            }
            else text = t('feed_many') + ': ' + count;

            Toast.show(text, 'bell', function () { Notify.open(); }, 6000);
        }
    };

    /* ------------------------------------------------------------------ */
    /* Уведомления                                                         */
    /* ------------------------------------------------------------------ */

    var Notify = {
        el: null,
        opened: false,

        init: function () {
            var self = this;

            this.el = $(
                '<div class="mobui-sheet">' +
                    '<div class="mobui-sheet__scrim"></div>' +
                    '<div class="mobui-sheet__surface">' +
                        '<div class="mobui-sheet__head">' +
                            '<div class="mobui-sheet__title">' + esc(t('notifications')) + '</div>' +
                            '<div class="mobui-sheet__close">' + icon('close') + '</div>' +
                        '</div>' +
                        '<div class="mobui-sheet__list"></div>' +
                    '</div>' +
                '</div>'
            );

            $('body').append(this.el);

            onTap(this.el.find('.mobui-sheet__scrim'), function () { self.close(); });
            onTap(this.el.find('.mobui-sheet__close'), function () { self.close(); });

            Lampa.Controller.add('mobui_sheet', {
                toggle: function () {
                    Lampa.Controller.collectionSet(self.el.find('.mobui-sheet__surface'));
                    Lampa.Controller.collectionFocus(false, self.el.find('.mobui-sheet__surface'));
                },
                up: function () { if (Navigator.canmove('up')) Navigator.move('up'); },
                down: function () { if (Navigator.canmove('down')) Navigator.move('down'); },
                back: function () { self.close(); }
            });
        },

        items: function () {
            return Feed.elements();
        },

        formatDate: function (time) {
            if (!time) return '';
            var d = new Date(time);
            if (isNaN(d.getTime())) return '';
            try { return d.toLocaleDateString(Lampa.Storage.get('language', 'ru'), { day: 'numeric', month: 'long' }); }
            catch (e) { return d.toDateString(); }
        },

        render: function () {
            var self = this;
            var list = this.el.find('.mobui-sheet__list').empty();
            var items = this.items();

            if (!items.length) {
                list.append($('<div class="mobui-sheet__empty"></div>').text(t('feed_empty')));
                return;
            }

            items.forEach(function (element, i) {
                var card = element.card || null;
                var poster = element.poster || (card && card.poster_path) || element.icon || element.img || '';

                if (poster && typeof poster === 'object') poster = poster[Lampa.Storage.get('tmdb_lang')] || (card && card.poster_path) || '';
                if (poster && poster.indexOf('http') !== 0 && poster.indexOf('./') !== 0) poster = tmdbImg(poster, 'w300');

                var badges = '';
                if (card) {
                    badges += badge(isSeries(card) ? t('series') : t('movie'));
                    if (cardQuality(card)) badges += badge(cardQuality(card));
                }

                var labels = (element.labels || []).map(function (l) { return translateObj(l); });

                var item = $(
                    '<div class="mobui-notice selector">' +
                        '<div class="mobui-notice__poster">' + (poster ? '<img src="' + esc(poster) + '" />' : '') + (card ? rating(cardVote(card)) : '') + '</div>' +
                        '<div class="mobui-notice__info">' +
                            '<div class="mobui-notice__top"><div class="mobui-notice__badges">' + badges + '</div><div class="mobui-notice__date">' + esc(self.formatDate(element.time)) + '</div></div>' +
                            '<div class="mobui-notice__content">' +
                                '<div class="mobui-notice__title"></div>' +
                                (labels.length ? '<div class="mobui-notice__episode">' + metaLine(labels) + '</div>' : '') +
                                '<div class="mobui-notice__descr"></div>' +
                            '</div>' +
                        '</div>' +
                    '</div>'
                );

                // Качество, если его нет в записи (сериал в «Продолжить» и т. п.) — подтягиваем
                if (card && !cardQuality(card)) {
                    Quality.get(card, function (q) {
                        var box = item.find('.mobui-notice__badges');
                        if (q && !box.find('.mobui-badge--q').length) box.append(badge(q, 'mobui-badge--q'));
                    });
                }

                item.find('.mobui-notice__title').html(translateObj(element.title));
                item.find('.mobui-notice__descr').html(translateObj(element.text));

                var go = function () {
                    if (!card) return;
                    self.close(true);
                    Lampa.Activity.push({
                        url: '',
                        component: 'full',
                        id: card.id,
                        method: element.method || (card.number_of_seasons || card.seasons || isSeries(card) ? 'tv' : 'movie'),
                        card: card,
                        source: card.source || Lampa.Storage.field('source')
                    });
                };

                item.on('hover:enter', go);
                onTap(item, go);

                if (i > 0) list.append('<div class="mobui-divider"></div>');
                list.append(item);
            });
        },

        open: function () {
            if (this.opened) return;

            Drawer.close(true);

            this.render();
            this.opened = true;
            this.el.addClass('open');
            $('body').addClass('mobui-sheet-open');

            Feed.markSeen();

            Lampa.Controller.toggle('mobui_sheet');
        },

        close: function (silent) {
            if (!this.opened) return;

            this.opened = false;
            this.el.removeClass('open');
            $('body').removeClass('mobui-sheet-open');

            Header.updateBell();

            if (!silent) Lampa.Controller.toggle('content');
        }
    };

    /* ------------------------------------------------------------------ */
    /* Запуск                                                              */
    /* ------------------------------------------------------------------ */

    /* ------------------------------------------------------------------ */
    /* «Картинка в картинке» в плеере Lampa на iPhone                      */
    /* ------------------------------------------------------------------ */

    // Lampa прячет кнопку PiP, когда открыта с экрана «Домой» на iOS.
    // Показываем её и, если стандартного API нет, включаем PiP через WebKit
    var Pip = {
        bound: false,

        video: function () {
            return document.querySelector('.player video');
        },

        enable: function () {
            var btn = document.querySelector('.player-panel__pip');
            if (!btn) return;

            btn.classList.remove('hide');

            if (this.bound) return;
            this.bound = true;

            var self = this;
            var handler = function (e) {
                var v = self.video();
                if (!v) return;

                v.setAttribute('playsinline', '');
                v.setAttribute('webkit-playsinline', '');

                // Стандартный API есть — дальше справится сама Lampa
                if (document.pictureInPictureEnabled && v.requestPictureInPicture) return;

                if (v.webkitSupportsPresentationMode && v.webkitSupportsPresentationMode('picture-in-picture')) {
                    e.stopImmediatePropagation();
                    e.preventDefault();
                    v.webkitSetPresentationMode(v.webkitPresentationMode === 'picture-in-picture' ? 'inline' : 'picture-in-picture');
                }
            };

            btn.addEventListener('hover:enter', handler, true);
            btn.addEventListener('click', handler, true);
        }
    };

    /* Статус-бар iOS: страница уходит под него, без отдельной подложки */
    var StatusBar = {
        color: '#120705',
        done: false,

        // iOS, приложение с экрана «Домой» + black-translucent: страница уходит под статус-бар,
        // но высота окна (100%, innerHeight) остаётся «экран минус статус-бар». Снизу
        // остаётся пустая полоса. Меряем недостающую высоту и дотягиваем раскладку до низа
        gap: 0,

        // Высота видимой области для CSS: фиксированный блок top:0/bottom:0
        // (не зависит от того, насколько мы растянули html/body)
        viewportHeight: function () {
            var probe = document.createElement('div');
            probe.style.cssText = 'position:fixed;top:0;bottom:0;left:0;width:0;visibility:hidden;pointer-events:none';
            document.documentElement.appendChild(probe);
            var h = probe.getBoundingClientRect().height;
            probe.parentNode.removeChild(probe);
            return h;
        },

        // Стили отдельным тегом: Lampa перезаписывает классы у <html>
        applyGap: function (gap) {
            var el = document.getElementById('mobui-gap-style');
            if (!el) {
                el = document.createElement('style');
                el.id = 'mobui-gap-style';
                document.head.appendChild(el);
            }

            el.textContent = !gap ? '' :
                'html, body { height: calc(100% + ' + gap + 'px) !important; }' +
                '.mobui-bg { bottom: -' + gap + 'px !important; }' +
                '.mobui-tabbar { bottom: ' + (24 - gap) + 'px !important; }' +
                '.mobui-drawer, .mobui-sheet { bottom: -' + gap + 'px !important; }' +
                'body.mobui .settings__content { height: calc(100% + ' + gap + 'px) !important; bottom: auto !important; }';
        },

        ios: function () {
            var ua = navigator.userAgent || '';
            return /iP(hone|ad|od)/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
        },

        standalone: function () {
            if (window.navigator.standalone) return true;
            try {
                return ['standalone', 'fullscreen', 'minimal-ui'].some(function (m) { return window.matchMedia('(display-mode: ' + m + ')').matches; });
            } catch (e) { return false; }
        },

        fixGap: function () {
            // Отключено: при растяжке до низа iOS сама меняет высоту окна, растяжка
            // снимается и включается снова — интерфейс прыгает. Надёжно убрать полосу
            // снизу плагином нельзя
            return;
            if (!this.standalone()) return;

            var self = this;

            this.innerGap = 0;

            var measure = function () {
                var portrait = window.innerWidth <= (self.realHeight ? self.realHeight() : window.innerHeight);
                var full = portrait ? Math.max(screen.width, screen.height) : Math.min(screen.width, screen.height);
                var clamp = function (g) { g = Math.round(g); return g >= 20 && g <= 100 ? g : 0; };

                // Меряем по настоящей высоте окна (window.innerHeight): она не меняется от того,
                // что мы растянули html/body. Замер по фиксированному блоку после растяжки
                // давал 0 и сбрасывал исправление (на iPhone: экран 956, окно 894 → 62)
                var real = self.realHeight ? self.realHeight() : window.innerHeight;
                var gap = clamp(full - real);

                // Это именно ошибка iOS только когда страница реально под статус-баром
                // (safe-area сверху > 0) и не хватает ровно его высоты. Иначе (Android,
                // iOS без viewport-fit=cover, где окно честно начинается под статус-баром)
                // ничего не трогаем
                var top = Diag.env('top');
                if (!self.ios() || top <= 0 || Math.abs(gap - top) > 4) gap = 0;

                if (gap === self.gap) { pending = null; return; }

                // iOS на мгновение отдаёт другую высоту окна (во время перерисовки после
                // растяжки и т. п.). Если реагировать на каждый замер, растяжка включается
                // и выключается по кругу — всё прыгает. Поэтому меняем решение только
                // после нескольких одинаковых замеров подряд, а выключаем ещё осторожнее
                if (pending === gap) hits++;
                else { pending = gap; hits = 1; }

                var need = (self.gap && !gap) ? 4 : 2;
                if (hits < need) {
                    clearTimeout(recheck);
                    recheck = setTimeout(measure, 500);
                    return;
                }

                pending = null;
                self.gap = gap;
                self.innerGap = gap;
                self.applyGap(gap);
                try { window.dispatchEvent(new Event('resize')); } catch (e) { }
            };

            var pending = null, hits = 0, recheck;

            // Lampa считает высоты слоёв от window.innerHeight — отдаём ей полную высоту
            try {
                var desc = Object.getOwnPropertyDescriptor(window, 'innerHeight') || Object.getOwnPropertyDescriptor(Window.prototype, 'innerHeight');

                if (desc && desc.get) {
                    var getter = desc.get;
                    this.realHeight = function () { return getter.call(window); };

                    Object.defineProperty(window, 'innerHeight', {
                        configurable: true,
                        get: function () {
                            var real = self.realHeight();
                            // Не больше высоты экрана, даже если iOS сама отдала полное окно
                            return Math.min(real + self.innerGap, Math.max(screen.width, screen.height, real));
                        }
                    });
                }
            } catch (e) { }

            measure();
            [300, 1000, 2500].forEach(function (t) { setTimeout(measure, t); });
            window.addEventListener('orientationchange', function () { setTimeout(measure, 400); });
            // iOS может уменьшить окно уже после запуска (окно было во весь экран,
            // потом стало короче на статус-бар) — перемеряем при каждом изменении
            var again;
            window.addEventListener('resize', function () {
                clearTimeout(again);
                again = setTimeout(measure, 150);
            });
        },

        // Статус-бар без подложки в приложении с экрана «Домой»: страница уходит под него.
        // Делается как можно раньше, до отрисовки Lampa. После смены viewport iOS может
        // оставить страницу прокрученной — тогда фиксированные элементы видны на месте,
        // а нажатия уходят мимо и нижняя панель уезжает за край. Поэтому сбрасываем
        // прокрутку и даём Lampa пересчитать размеры
        translucent: function () {
            if (this.done) return;
            this.done = true;

            // Экспериментально и по умолчанию выключено: без тегов в исходном index.html
            // iOS применяет режим нестабильно (граница у статус-бара, обрезанное меню)
            var on = Lampa.Storage.get('mobui_translucent', 'false');
            if (!(on === true || on === 'true')) return;

            var head = document.head;

            var viewport = head.querySelector('meta[name="viewport"]');
            if (viewport && viewport.content.indexOf('viewport-fit') < 0) viewport.content += ', viewport-fit=cover';

            var style = head.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
            if (!style) {
                style = document.createElement('meta');
                style.name = 'apple-mobile-web-app-status-bar-style';
                head.appendChild(style);
            }
            style.content = 'black-translucent';

            var fix = function () {
                if (window.scrollX || window.scrollY) window.scrollTo(0, 0);
                if (document.documentElement.scrollTop) document.documentElement.scrollTop = 0;
                if (document.body && document.body.scrollTop) document.body.scrollTop = 0;
            };

            var relayout = function () {
                fix();
                try { window.dispatchEvent(new Event('resize')); } catch (e) { }
            };

            [0, 100, 400, 1000, 2500].forEach(function (t) { setTimeout(relayout, t); });

            window.addEventListener('scroll', fix, { passive: true });
            window.addEventListener('orientationchange', function () { setTimeout(relayout, 300); });
            if (window.visualViewport) window.visualViewport.addEventListener('resize', fix);
        },
        init: function () {
            var self = this;
            var head = document.head;

            this.translucent();

            var theme = head.querySelector('meta[name="theme-color"]');
            if (!theme) {
                theme = document.createElement('meta');
                theme.name = 'theme-color';
                head.appendChild(theme);
            }

            var lock = function () {
                // Во время проигрывания — чёрный; иначе цвет фона под шапкой, если его удалось подобрать, иначе базовый
                var c = document.documentElement.classList.contains('mobui-player-black') ? '#000000' : (Bg.color || self.color);
                if (theme.getAttribute('content') !== c) theme.setAttribute('content', c);
            };

            lock();

            // Фон Lampa перекрашивает theme-color под картинку — возвращаем свой
            if (window.MutationObserver) new MutationObserver(lock).observe(theme, { attributes: true, attributeFilter: ['content'] });

            this.lockTheme = lock;

            document.documentElement.style.backgroundColor = self.color;
        },

        // Плеер открыт: поля вокруг видео и статус-бар чёрные. Lampa после шторок оставляет
        // там цвет страницы/шторки — класс на <html> и !important в CSS это перекрывают
        player: function (open) {
            var root = document.documentElement;
            root.classList.toggle('mobui-player-black', !!open);
            root.style.backgroundColor = open ? '#000' : this.color;
            if (document.body) document.body.style.backgroundColor = open ? '#000' : this.color;
            if (this.lockTheme) this.lockTheme();
        }
    };

    /* Диагностика экрана (настройки Fluidity): размеры окна и безопасных зон */
    var Diag = {
        el: null,

        env: function (side) {
            var p = document.createElement('div');
            p.style.cssText = 'position:fixed;visibility:hidden;padding-top:env(safe-area-inset-' + side + ')';
            (document.body || document.documentElement).appendChild(p);
            var v = parseFloat(getComputedStyle(p).paddingTop) || 0;
            p.parentNode.removeChild(p);
            return v;
        },

        text: function () {
            var tab = document.querySelector('.mobui-tabbar');
            var vv = window.visualViewport;
            var rows = [
                'v ' + VERSION,
                'standalone: nav=' + !!window.navigator.standalone + ' media=' + StatusBar.standalone(),
                'screen: ' + screen.width + '×' + screen.height,
                'inner: ' + window.innerWidth + '×' + window.innerHeight + (StatusBar.realHeight ? ' (real ' + StatusBar.realHeight() + ')' : ''),
                'client: ' + document.documentElement.clientHeight + ', fixed: ' + StatusBar.viewportHeight() + (vv ? ', visual: ' + Math.round(vv.height) : ''),
                'safe: top ' + this.env('top') + ', bottom ' + this.env('bottom'),
                'gap: css ' + StatusBar.gap + ', js ' + (StatusBar.innerGap || 0),
                'colors: page ' + getComputedStyle(document.documentElement).backgroundColor + ', theme ' + ((document.querySelector('meta[name="theme-color"]') || {}).content || '-') + ', tint ' + (Bg.color || '-'),
                'body: ' + Math.round(document.body.getBoundingClientRect().height) + ', tabbar bottom: ' + (tab ? Math.round(tab.getBoundingClientRect().bottom) : '-'),
                'viewport: ' + ((document.querySelector('meta[name="viewport"]') || {}).content || '')
            ];
            return rows.join('\n');
        },

        toggle: function (on) {
            if (!on) {
                if (this.el) { this.el.remove(); this.el = null; }
                return;
            }

            if (!this.el) {
                this.el = $('<pre class="mobui-diag"></pre>');
                $('body').append(this.el);
                var self = this;
                onTap(this.el, function () { self.el.text(self.text()); });
            }

            this.el.text(this.text());
        }
    };

    function isMobile() {
        try { if (Lampa.Platform.screen('mobile')) return true; } catch (e) { }
        return window.innerWidth <= 600 && ('ontouchstart' in window);
    }

    /* ------------------------------------------------------------------ */
    /* Размер логотипа                                                     */
    /* ------------------------------------------------------------------ */

    var LogoSize = {
        KEY: 'mobui_logo_size',
        scales: { xs: 0.6, s: 0.8, m: 1, l: 1.3, xl: 1.6 },
        apply: function (v) {
            var k = v || Lampa.Storage.get(this.KEY, 'm');
            var scale = this.scales[k] || 1;
            document.body.style.setProperty('--mu-logo-scale', String(scale));
            document.body.style.setProperty('--fl-scale', String(scale));
        },
        init: function () {
            var self = this;
            self.apply();
            try {
                Lampa.Storage.listener.follow('change', function (e) {
                    if (e && e.name === self.KEY) self.apply(e.value);
                });
            } catch (e) { }
        }
    };

    /* ------------------------------------------------------------------ */
    /* Страница фильма: цветной логотип вместо названия, без слогана       */
    /* ------------------------------------------------------------------ */

    var FullLogo = {
        CSS: '.mobui-fl-logo{display:block;width:auto;height:auto;object-fit:contain;margin:.2em 0 .5em;' +
            'max-width:min(100%, calc(78% * var(--fl-scale, 1)));max-height:calc(110px * var(--fl-scale, 1));' +
            'filter:none !important;-webkit-filter:none !important}' +
            '.mobui-fl-hide{display:none !important}',
        norm: function (x) {
            return (x || '').replace(/[«»"“”„]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
        },
        pick: function (logos) {
            var order = ['ru', 'en', null];
            var list = (logos || []).filter(function (l) { return !/\.svg$/i.test(l.file_path); });
            for (var i = 0; i < order.length; i++) {
                var f = list.filter(function (l) { return (l.iso_639_1 || null) === order[i]; });
                if (f.length) return f[0].file_path;
            }
            return list.length ? list[0].file_path : '';
        },
        hideTagline: function (root, movie) {
            var self = this;
            root.find('.full-start-new__tagline, .full-start__tagline, .full--tagline, [class*="tagline"]').addClass('mobui-fl-hide');
            var tag = self.norm(movie.tagline);
            if (!tag) return;
            root.find('*').each(function () {
                if (this.children.length === 0 && self.norm($(this).text()) === tag) $(this).addClass('mobui-fl-hide');
            });
        },
        setLogo: function (root, movie) {
            var self = this;
            var title = root.find('.full-start-new__title, .full-start__title').first();
            if (!title.length || title.find('.mobui-fl-logo').length) return;
            var isTv = !!movie.name && !movie.title;
            var key = Lampa.TMDB && Lampa.TMDB.key ? Lampa.TMDB.key() : '';
            var url = Lampa.TMDB.api((isTv ? 'tv/' : 'movie/') + movie.id + '/images?include_image_language=ru,en,null&api_key=' + key);
            new Lampa.Reguest().silent(url, function (data) {
                var path = self.pick(data && data.logos);
                if (!path || title.find('.mobui-fl-logo').length) return;
                var img = $('<img class="mobui-fl-logo" alt="">');
                img.on('load', function () {
                    title.contents().each(function () {
                        if (this.nodeType === 3) $(this).wrap('<span class="mobui-fl-hide"></span>');
                        else if (this !== img[0]) $(this).addClass('mobui-fl-hide');
                    });
                    title.prepend(img);
                });
                img.attr('src', Lampa.TMDB.image('t/p/w500' + path));
            }, function () { });
        },
        init: function () {
            var self = this;
            $('head').append('<style id="mobui-fl-style">' + self.CSS + '</style>');
            Lampa.Listener.follow('full', function (e) {
                if (e.type !== 'complite' || e.mobui_ghost || !e.data || !e.data.movie) return;
                try {
                    var root = $(e.object.activity.render());
                    var movie = e.data.movie;
                    var tagOn = Lampa.Storage.get('mobui_hide_tagline', true);
                    var logoOn = Lampa.Storage.get('mobui_full_logo', true);
                    tagOn = tagOn === true || tagOn === 'true';
                    logoOn = logoOn === true || logoOn === 'true';
                    if (tagOn) {
                        self.hideTagline(root, movie);
                        setTimeout(function () { self.hideTagline(root, movie); }, 600);
                    }
                    if (logoOn) self.setLogo(root, movie);
                } catch (x) { }
            });
        }
    };

    /* ------------------------------------------------------------------ */
    /* Apple TV: интерфейс для широких экранов (ТВ / ПК / планшет)         */
    /* ------------------------------------------------------------------ */

    var AppleTV = {
        PROVIDERS: [
            { name: 'NETFLIX',     cls: 'p-netflix', prov: 8 },
            { name: 'prime video', cls: 'p-prime',   prov: 9 },
            { name: 'Disney+',     cls: 'p-disney',  prov: 337 },
            { name: 'HBO max',     cls: 'p-hbo',     prov: 384 },
            { name: 'hulu',        cls: 'p-hulu',    prov: 15 },
            { name: 'Paramount+',  cls: 'p-para',    prov: 531 }
        ],
        GENRES: [
            [28, 'Боевик'], [12, 'Приключения'], [16, 'Мультфильм'], [35, 'Комедия'], [80, 'Криминал'],
            [99, 'Документальный'], [18, 'Драма'], [10751, 'Семейный'], [14, 'Фэнтези'], [36, 'История'],
            [27, 'Ужасы'], [10402, 'Музыка'], [9648, 'Детектив'], [10749, 'Мелодрама'], [878, 'Фантастика'],
            [53, 'Триллер'], [10752, 'Военный'], [37, 'Вестерн']
        ],
        TV_GENRE: { 28: 10759, 12: 10759, 878: 10765, 14: 10765, 10752: 10768 },

        CSS: [
            'body{background:#0b0b0d !important}',
            '.menu{display:none !important}',
            '.head{position:fixed;top:0;left:0;right:0;z-index:50;display:flex !important;align-items:center;justify-content:space-between;padding:1.1em 2.4em !important;background:linear-gradient(#000a,transparent) !important;height:auto !important}',
            '.head > *:not(.atv-logo):not(.atv-nav):not(.atv-right){display:none !important}',
            '.atv-logo{width:3em;height:3em;border-radius:.7em;background:#111;display:flex;align-items:center;justify-content:center;font-size:.8em;font-weight:700;color:#fff;border:1px solid #fff2}',
            '.atv-nav,.atv-right{display:flex;align-items:center;gap:.3em;padding:.35em .6em;border-radius:2em;background:rgba(30,30,34,.72);border:1px solid #ffffff1f;-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px)}',
            '.atv-i{padding:.55em 1em;border-radius:2em;font-weight:600;font-size:1.05em;color:#fff;white-space:nowrap}',
            '.atv-i.focus{background:#fff;color:#000}',
            '.atv-i svg{width:1.1em;height:1.1em;vertical-align:middle;fill:none;stroke:currentColor;stroke-width:2}',
            '.activity__body{padding-top:5.6em}',
            'body.atv-home .activity__body{padding-top:0}',

            '.atv-hero{position:relative;height:34em;overflow:hidden;background:#000;margin-bottom:1.5em}',
            '.atv-hero__bg{position:absolute;top:0;right:0;bottom:0;left:0;background-size:cover;background-position:center 20%}',
            '.atv-hero:after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;background:linear-gradient(90deg,#000c 0%,transparent 60%),linear-gradient(0deg,#0b0b0d 0%,transparent 45%)}',
            '.atv-hero__body{position:absolute;left:3.5em;bottom:4.2em;z-index:2;max-width:34em}',
            '.atv-hero__logo{max-width:20em;max-height:7em;margin-bottom:1em;display:block}',
            '.atv-hero__title{font-size:3em;font-weight:700;letter-spacing:.04em;margin-bottom:.4em;color:#e8c98a;text-transform:uppercase}',
            '.atv-hero__meta{font-size:.95em;opacity:.85;margin-bottom:.7em}',
            '.atv-hero__text{font-size:1.1em;line-height:1.45;opacity:.9;margin-bottom:1.3em;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}',
            '.atv-btns{display:flex;gap:.8em;align-items:center}',
            '.atv-btn{padding:.8em 2em;border-radius:2em;background:rgba(40,40,44,.8);border:1px solid #fff2;font-weight:700;color:#fff}',
            '.atv-btn.main{background:#fff;color:#000;padding:.8em 2.4em}',
            '.atv-btn.focus{background:#fff;color:#000;transform:scale(1.05)}',
            '.atv-dots{position:absolute;right:3.5em;bottom:4.5em;z-index:2;display:flex;gap:.5em;align-items:center}',
            '.atv-dots i{width:2.2em;height:.25em;border-radius:1em;background:#fff4}',
            '.atv-dots i.on{width:4em;background:#fff}',

            '.atv-prov{margin:0 3.5em 1.5em;padding:1em 1.2em;border-radius:1.4em;background:rgba(30,30,34,.6);border:1px solid #ffffff1a;display:flex;gap:1em;overflow:hidden}',
            '.atv-p{flex:0 0 14.5em;height:6.4em;border-radius:1em;background:#26262a;display:flex;align-items:center;justify-content:center;font-size:1.9em;font-weight:800;color:#fff}',
            '.atv-p.focus{background:#3a3a40;box-shadow:0 0 0 .15em #fff}',
            '.p-netflix{color:#e50914 !important;letter-spacing:.04em}',
            '.p-prime{font-size:1.5em !important}.p-disney{font-style:italic;font-weight:600 !important}',
            '.p-hbo{letter-spacing:-.02em}.p-hulu{color:#1ce783 !important;font-size:2.4em !important}',
            '.p-para{font-style:italic;font-weight:600 !important;font-size:1.6em !important}',

            '.atv-ph{display:flex;align-items:center;gap:1.4em;padding:.2em 3.2em 1.2em}',
            '.atv-ph__brand{font-size:2.6em;font-weight:800;letter-spacing:.03em}',
            '.atv-seg{display:flex;padding:.25em;border-radius:2em;background:rgba(30,30,34,.8);border:1px solid #ffffff1f}',
            '.atv-seg__i{padding:.5em 1.1em;border-radius:2em;font-weight:600;color:#fff}',
            '.atv-seg__i.on{background:#fff;color:#000}',
            '.atv-seg__i.focus{box-shadow:0 0 0 .15em #fff}',
            '.atv-ph__filters{margin-left:auto;display:flex;gap:.7em}',
            '.atv-pill{padding:.65em 1.2em;border-radius:2em;background:rgba(30,30,34,.8);border:1px solid #ffffff1f;font-weight:600;color:#fff}',
            '.atv-pill.focus{background:#fff;color:#000}',

            '.card{border-radius:1em !important}.card__view{border-radius:1em !important;overflow:hidden}',
            '.card.focus .card__view:after,.card.hover .card__view:after{border-radius:1em !important;border-color:#fff !important}',

            '.torrent-filter .simple-button,.filter--sort,.filter--filter,.filter--search{border-radius:2em !important}',

            '.atv-info{position:absolute;right:3.5em;bottom:3em;width:25em;padding:1.2em 1.5em;border-radius:1.6em;background:rgba(18,18,22,.78);border:1px solid #ffffff22;-webkit-backdrop-filter:blur(22px);backdrop-filter:blur(22px);z-index:5;font-size:.95em}',
            '.atv-info div{display:flex;justify-content:space-between;gap:1.5em;padding:.8em 0;border-bottom:1px solid #ffffff14}',
            '.atv-info div:last-child{border:0}.atv-info span{opacity:.55}.atv-info b{font-weight:500;text-align:right}',
            '.full-start-new__buttons .full-start__button,.full-start__button{width:3.8em;height:3.8em;min-width:0;padding:0;border-radius:1.2em !important;display:inline-flex;align-items:center;justify-content:center;background:rgba(30,30,34,.8);border:1px solid #ffffff1f}',
            '.full-start__button span{display:none !important}',
            '.full-start__button.focus{background:#fff !important;color:#000 !important}'
        ].join(''),

        go: function (obj) { Lampa.Activity.push(obj); },
        home: function () { this.go({ url: '', title: 'Главная', component: 'main', source: 'tmdb', page: 1 }); },
        icon: function (p) { return '<svg viewBox="0 0 24 24">' + p + '</svg>'; },
        api: function (path) {
            var key = Lampa.TMDB && Lampa.TMDB.key ? Lampa.TMDB.key() : '';
            return Lampa.TMDB.api(path + (path.indexOf('?') > -1 ? '&' : '?') + 'language=ru&api_key=' + key);
        },
        get: function (url, ok) { new Lampa.Reguest().silent(url, ok, function () { }); },
        img: function (p, size) { return Lampa.TMDB.image('t/p/' + (size || 'original') + p); },

        /* ---------- верхняя панель ---------- */
        buildNav: function () {
            var self = this, head = $('.head');
            if (!head.length || head.find('.atv-nav').length) return;
            var nav = $('<div class="atv-nav"></div>');
            var items = [
                { html: self.icon('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'), fn: function () { Lampa.Search.open(); } },
                { html: 'Главная', fn: function () { self.home(); } },
                { html: 'Фильмы', fn: function () { self.go({ url: 'movie', title: 'Фильмы', component: 'category', source: 'tmdb', page: 1 }); } },
                { html: 'Мультфильмы', fn: function () { self.go({ url: 'discover/movie?with_genres=16', title: 'Мультфильмы', component: 'category_full', source: 'tmdb', page: 1 }); } },
                { html: 'Сериалы', fn: function () { self.go({ url: 'tv', title: 'Сериалы', component: 'category', source: 'tmdb', page: 1 }); } },
                { html: self.icon('<path d="M6 3h12v18l-6-4-6 4z"/>'), fn: function () { self.go({ url: '', title: 'Закладки', component: 'bookmarks', page: 1 }); } }
            ];
            items.forEach(function (it) {
                var el = $('<div class="atv-i selector">' + it.html + '</div>');
                el.on('hover:enter', it.fn);
                nav.append(el);
            });
            var right = $('<div class="atv-right"></div>');
            var clock = $('<div class="atv-i"></div>');
            var prof = $('<div class="atv-i selector">' + self.icon('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>') + '</div>');
            prof.on('hover:enter', function () { Lampa.Settings.open(); });
            right.append(clock).append(prof);
            var tick = function () {
                var d = new Date();
                clock.text(('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2));
            };
            tick(); setInterval(tick, 20000);
            head.append($('<div class="atv-logo">Lampa</div>')).append(nav).append(right);
        },

        /* ---------- страница провайдера (Netflix и др.) ---------- */
        providerObj: function (st) {
            var q = 'with_watch_providers=' + st.prov.prov + '&watch_region=UA&sort_by=' + st.sort;
            if (st.sort.indexOf('vote_average') === 0) q += '&vote_count.gte=300';
            if (st.genre) q += '&with_genres=' + (st.type === 'tv' && this.TV_GENRE[st.genre] ? this.TV_GENRE[st.genre] : st.genre);
            if (st.year) q += (st.type === 'movie' ? '&primary_release_year=' : '&first_air_date_year=') + st.year;
            return {
                url: 'discover/' + st.type + '?' + q, title: st.prov.name,
                component: 'category_full', source: 'tmdb', page: 1, atv_provider: st
            };
        },
        openProvider: function (prov) {
            this.go(this.providerObj({ prov: prov, type: 'movie', genre: '', year: '', sort: 'popularity.desc' }));
        },
        reload: function (st) {
            var o = this.providerObj(st);
            if (Lampa.Activity.replace) Lampa.Activity.replace(o); else Lampa.Activity.push(o);
        },
        pick: function (title, items, cur, done) {
            Lampa.Select.show({
                title: title,
                items: items.map(function (i) { return { title: i[1], value: i[0], selected: String(i[0]) === String(cur) }; }),
                onSelect: function (a) { done(a.value); },
                onBack: function () { Lampa.Controller.toggle('content'); }
            });
        },
        buildProviderHeader: function (root, st) {
            var self = this;
            if (root.find('.atv-ph').length) return;
            var ph = $('<div class="atv-ph"></div>');
            ph.append('<div class="atv-ph__brand">' + st.prov.name + '</div>');

            var seg = $('<div class="atv-seg"></div>');
            [['movie', 'Фильмы'], ['tv', 'Сериалы']].forEach(function (x) {
                var el = $('<div class="atv-seg__i selector' + (st.type === x[0] ? ' on' : '') + '">' + x[1] + '</div>');
                el.on('hover:enter', function () {
                    if (st.type === x[0]) return;
                    st.type = x[0]; st.genre = ''; st.sort = 'popularity.desc';
                    self.reload(st);
                });
                seg.append(el);
            });
            ph.append(seg);

            var years = [['', 'Все годы']], y = new Date().getFullYear();
            for (; y >= 1995; y--) years.push([String(y), String(y)]);
            var genres = [['', 'Все жанры']].concat(this.GENRES);
            var sorts = [['popularity.desc', 'Популярное'], ['vote_average.desc', 'По рейтингу'],
                [st.type === 'movie' ? 'primary_release_date.desc' : 'first_air_date.desc', 'Новинки']];
            var name = function (list, v) { for (var i = 0; i < list.length; i++) if (String(list[i][0]) === String(v)) return list[i][1]; return list[0][1]; };

            var filters = $('<div class="atv-ph__filters"></div>');
            [
                ['Жанр', genres, 'genre'], ['Год', years, 'year'], ['Сортировка', sorts, 'sort']
            ].forEach(function (f) {
                var el = $('<div class="atv-pill selector">' + name(f[1], st[f[2]]) + ' ▾</div>');
                el.on('hover:enter', function () {
                    self.pick(f[0], f[1], st[f[2]], function (v) { st[f[2]] = v; self.reload(st); });
                });
                filters.append(el);
            });
            ph.append(filters);
            root.find('.scroll__body').first().prepend(ph);
        },

        /* ---------- главная: баннер + провайдеры ---------- */
        buildHero: function (host) {
            var self = this;
            if (host.find('.atv-hero').length) return;
            var hero = $('<div class="atv-hero"><div class="atv-hero__bg"></div><div class="atv-hero__body"></div><div class="atv-dots"></div></div>');
            var prov = $('<div class="atv-prov"></div>');
            this.PROVIDERS.forEach(function (p) {
                var el = $('<div class="atv-p selector ' + p.cls + '">' + p.name + '</div>');
                el.on('hover:enter', function () { self.openProvider(p); });
                prov.append(el);
            });
            host.prepend(prov).prepend(hero);

            this.get(this.api('trending/all/week'), function (data) {
                var list = (data.results || []).filter(function (x) { return x.backdrop_path; }).slice(0, 5);
                if (!list.length) return;
                var idx = 0, paused = false;
                var dots = hero.find('.atv-dots');
                var pauseBtn = $('<span style="margin-right:.8em;font-weight:700;cursor:pointer">II</span>');
                dots.append(pauseBtn);
                list.forEach(function () { dots.append('<i></i>'); });

                var show = function (i) {
                    var m = list[i], isTv = m.media_type === 'tv' || !!m.name;
                    var year = ((m.release_date || m.first_air_date || '') + '').slice(0, 4);
                    hero.find('.atv-hero__bg').css('background-image', 'url(' + self.img(m.backdrop_path) + ')');
                    dots.find('i').removeClass('on').eq(i).addClass('on');
                    var body = hero.find('.atv-hero__body').empty();
                    var logoWrap = $('<div></div>').append('<div class="atv-hero__title">' + (m.title || m.name) + '</div>');
                    body.append(logoWrap);
                    body.append('<div class="atv-hero__meta">★ ' + (m.vote_average || 0).toFixed(1) + ' &nbsp;·&nbsp; ' + year + ' &nbsp;·&nbsp; 4K</div>');
                    body.append('<div class="atv-hero__text">' + (m.overview || '') + '</div>');
                    var open = function () {
                        self.go({ url: '', component: 'full', id: m.id, method: isTv ? 'tv' : 'movie', card: m, source: 'tmdb' });
                    };
                    var watch = $('<div class="atv-btn main selector">▶ &nbsp;СМОТРЕТЬ</div>').on('hover:enter', open);
                    var more = $('<div class="atv-btn selector">+ &nbsp;|&nbsp; ⓘ</div>').on('hover:enter', open);
                    body.append($('<div class="atv-btns"></div>').append(watch).append(more));
                    self.get(self.api((isTv ? 'tv/' : 'movie/') + m.id + '/images?include_image_language=ru,en,null'), function (im) {
                        var path = FullLogo.pick(im && im.logos);
                        if (path && idx === i) logoWrap.html('<img class="atv-hero__logo" src="' + self.img(path, 'w500') + '">');
                    });
                };
                pauseBtn.on('click', function () { paused = !paused; pauseBtn.text(paused ? '▶' : 'II'); });
                show(0);
                var timer = setInterval(function () {
                    if (!document.body.contains(hero[0])) { clearInterval(timer); return; }
                    if (!paused) { idx = (idx + 1) % list.length; show(idx); }
                }, 8000);
            });
        },

        /* ---------- страница фильма: карточка справа ---------- */
        buildInfo: function (e) {
            try {
                var movie = e.data.movie, root = $(e.object.activity.render());
                if (root.find('.atv-info').length) return;
                var genres = (movie.genres || []).map(function (g) { return g.name; }).join(', ');
                var cast = ((e.data.persons && e.data.persons.cast) || []).slice(0, 4).map(function (c) { return c.name; }).join(', ');
                var date = movie.release_date || movie.first_air_date || '';
                if (date) date = fmtDate(date);
                var rows = [
                    ['Тип', movie.name && !movie.title ? 'Сериал' : 'Фильм'],
                    ['Выпущено', date],
                    ['Жанры', genres],
                    ['Рейтинг', (movie.vote_average || 0).toFixed(1) + ' / 10']
                ];
                if (cast) rows.push(['В ролях', cast]);
                var box = $('<div class="atv-info"></div>');
                rows.forEach(function (r) { box.append('<div><span>' + r[0] + '</span><b>' + r[1] + '</b></div>'); });
                root.find('.full-start-new, .full-start').first().append(box);
            } catch (x) { }
        },

        init: function () {
            var self = this;
            $('head').append('<style id="atv-style">' + self.CSS + '</style>');
            document.body.classList.add('mobui-atv');
            self.buildNav();

            Lampa.Listener.follow('activity', function (e) {
                if (e.type !== 'start') return;
                document.body.classList.toggle('atv-home', e.component === 'main');
                setTimeout(function () {
                    try {
                        var root = $(e.object.activity.render());
                        if (e.component === 'main') self.buildHero(root.find('.scroll__body').first());
                        if (e.component === 'category_full' && e.object.atv_provider) self.buildProviderHeader(root, e.object.atv_provider);
                    } catch (x) { }
                }, 400);
            });
            Lampa.Listener.follow('full', function (e) { if (e.type === 'complite') self.buildInfo(e); });
        }
    };

    function start() {
        if (window.mobui_started) return;
        window.mobui_started = true;

        Lampa.Manifest && Lampa.Manifest.plugins && Lampa.Manifest.plugins.push && Lampa.Manifest.plugins.push({ type: 'other', name: 'Fluidity', version: VERSION });

        if (!isMobile()) {
            AppleTV.init();
            FullLogo.init();
            return;
        }

        $('head').append('<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Roboto+Mono:wght@400;500;700&display=swap">');
        $('head').append('<style id="mobui-style">' + CSS + '</style>');

        document.body.classList.add('mobui');

        LogoSize.init();
        FullLogo.init();

        Continue.register();

        StatusBar.init();

        // Встроенный плеер Lampa: наши шапка и табы над ним не нужны
        try {
            var setOpen = function (open) {
                var was = document.body.classList.contains('mobui-player-open');
                document.body.classList.toggle('mobui-player-open', !!open);
                try { StatusBar.player(open); } catch (e) { }
                // Вышли из плеера (часто уже в другой ориентации) — пересчитать раскладку страницы,
                // иначе трейлер остаётся с отступом, посчитанным для повёрнутого экрана
                if (was && !open) [0, 300, 800].forEach(function (ms) {
                    setTimeout(function () { try { window.dispatchEvent(new Event('resize')); } catch (e) { } }, ms);
                });
            };
            var syncPlayer = function () {
                var open = false;
                try { open = Lampa.Player.opened(); } catch (e) { }
                setOpen(open);
            };
            Lampa.Player.listener.follow('start', function () { setOpen(true); Pip.enable(); });
            Lampa.Player.listener.follow('ready', function () { setOpen(true); Pip.enable(); });
            Lampa.Player.listener.follow('destroy', function () { setTimeout(syncPlayer, 0); });
        } catch (e) { }

        var parts = [TapGuard, CardPress, SelectBox, PersonRow, Bg, Header, Notify, TabBar, Drawer, Quality, Feed, Cards, Hero, Settings, Search, RelSource, CardActions, TapWatch, Online];

        parts.forEach(function (part) {
            try { part.init(); }
            catch (e) { console.error('Fluidity', 'init error', e); }
        });

        var fill = Lampa.Storage.get('mobui_testfill', 'false');
        if (fill === true || fill === 'true') TestFill.toggle(true);

        var clear = Lampa.Storage.get('mobui_testclear', 'false');
        if (clear === true || clear === 'true') TestFill.clear(true);

        var diag = Lampa.Storage.get('mobui_diag', 'false');
        if (diag === true || diag === 'true') setTimeout(function () { Diag.toggle(true); }, 1500);

        console.log('Fluidity', 'started', VERSION);
    }

    // Тест: сплошной яркий фон без картинки и затемнения. Нужен, чтобы понять,
    // чьё затемнение под статус-баром — наше или системное (iOS)
    var TestFill = {
        toggle: function (on) {
            var el = document.getElementById('mobui-testfill-style');
            if (!on) { if (el) el.remove(); return; }
            if (!el) {
                el = document.createElement('style');
                el.id = 'mobui-testfill-style';
                document.head.appendChild(el);
            }
            el.textContent =
                'html, body, body.mobui, .mobui-bg { background: #ff00ff !important; }' +
                '.mobui-bg__img, .mobui-bg__overlay { display: none !important; }';
        },

        // iOS рисует под статус-баром полосу-градиент цветом фона страницы (html/body).
        // Проверка: убираем этот цвет совсем
        clear: function (on) {
            var el = document.getElementById('mobui-testclear-style');
            if (!on) { if (el) el.remove(); return; }
            if (!el) {
                el = document.createElement('style');
                el.id = 'mobui-testclear-style';
                document.head.appendChild(el);
            }
            el.textContent = 'html, body, body.mobui { background: transparent !important; background-color: transparent !important; }';
        }
    };

    function boot() {
        if (!window.Lampa || !Lampa.Listener) return setTimeout(boot, 200);

        try {
            if (isMobile()) {
                // Тёмный цвет фона сразу при загрузке: iOS красит им область статус-бара
                document.documentElement.style.backgroundColor = StatusBar.color;
                if (document.body) document.body.style.backgroundColor = StatusBar.color;
                StatusBar.fixGap();
                StatusBar.translucent();
                Continue.register();
            }
        } catch (e) { }

        if (window.appready) start();
        else {
            Lampa.Listener.follow('app', function (e) {
                if (e.type === 'ready') start();
            });
        }
    }

    boot();
})();
