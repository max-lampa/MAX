(function (window, document) {
'use strict';
var styles = {
"core":".khv-button {\n    box-sizing: border-box;\n    min-width: 44px;\n    min-height: 44px;\n    border: 1px solid rgba(255, 255, 255, .22);\n    border-radius: .72em;\n    background: #29363e;\n    color: #fff;\n    font: inherit;\n    cursor: pointer;\n}\n\n.khv-button:hover {\n    background: #3b4c56;\n}\n\n.khv-button.focus,\n.khv-button:focus {\n    outline: 2px solid #b7f4e6;\n    outline-offset: 2px;\n}\n\n.khv-monochrome {\n    --khv-art-saturation: 0;\n    --khv-art-color-duration: .25s;\n}\n\n.khv-monochrome .khv-monochrome-focus {\n    --khv-art-saturation: 1;\n}\n\n@media (prefers-reduced-motion: reduce) {\n    .khv-monochrome {\n        --khv-art-color-duration: 0s;\n    }\n}\n\n.head::before {\n    content: \u0022\u0022;\n    position: absolute;\n    z-index: -1;\n    top: 0;\n    right: 0;\n    bottom: -3.8em;\n    left: 0;\n    pointer-events: none;\n    background: linear-gradient(to bottom,\n        rgba(18, 20, 28, .43) 12%, rgba(18, 20, 28, .41) 29%,\n        rgba(18, 20, 28, .38) 42%, rgba(18, 20, 28, .30) 57%,\n        rgba(18, 20, 28, .16) 74%, rgba(18, 20, 28, .025) 94%, rgba(18, 20, 28, 0));\n}\n\n@supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) and\n    ((mask-image: linear-gradient(#000, transparent)) or (-webkit-mask-image: linear-gradient(#000, transparent))) {\n    body:not(.light--version) .head::before {\n        --khv-head-mask: linear-gradient(to bottom, #000 12%, rgba(0, 0, 0, .98) 29%,\n            rgba(0, 0, 0, .92) 42%, rgba(0, 0, 0, .75) 57%,\n            rgba(0, 0, 0, .40) 74%, rgba(0, 0, 0, .07) 94%, transparent);\n        background: rgba(18, 20, 28, .30);\n        -webkit-backdrop-filter: blur(28px) saturate(1.5);\n        backdrop-filter: blur(28px) saturate(1.5);\n        -webkit-mask-image: var(--khv-head-mask);\n        mask-image: var(--khv-head-mask);\n    }\n}\n\n.head .selector.focus,\n.head .selector.hover,\n.head .selector:focus {\n    background-color: #f7f8fa;\n    color: #171b23;\n    border-radius: 999px;\n    box-shadow: 0 .2em .65em rgba(12, 16, 24, .25);\n}\n\n@media (hover: hover) {\n    .head .selector:hover,\n    .head .head__menu-icon:hover,\n    .head .head__backward:hover {\n        background-color: #f7f8fa;\n        color: #171b23;\n        border-radius: 999px;\n        box-shadow: 0 .2em .65em rgba(12, 16, 24, .25);\n    }\n}\n\nbody.khv-hero-home .head,\nbody.khv-apple-movie .head,\nbody.khv-fluid-movie .head,\nbody.khv-reference-online .head {\n    background: transparent !important;\n    box-shadow: none !important;\n    -webkit-backdrop-filter: none !important;\n    backdrop-filter: none !important;\n}\n\nbody.khv-hero-home .head__body,\nbody.khv-apple-movie .head__body,\nbody.khv-fluid-movie .head__body,\nbody.khv-reference-online .head__body {\n    background: transparent !important;\n}\n\nbody .wrap__content.khv-header-inset {\n    padding-top: var(--khv-header-height, 0px) !important;\n}\n\nbody .activity--active .scroll.khv-header-inset {\n    height: calc(100vh - var(--khv-header-height, 0px)) !important;\n}\n\n.khv-cover {\n    position: relative;\n    overflow: hidden;\n    height: 220px;\n    height: clamp(170px, 55vw, 260px);\n    border-radius: 16px;\n    background: rgba(255, 255, 255, .04);\n}\n\n.khv-cover::before,\n.khv-cover::after {\n    content: \u0022\u0022;\n    position: absolute;\n    top: 0;\n    right: 0;\n    bottom: 0;\n    left: 0;\n    border-radius: inherit;\n    pointer-events: none;\n}\n\n.khv-cover::before {\n    z-index: 4;\n    border: 1px solid rgba(255, 255, 255, .48);\n    mix-blend-mode: overlay;\n}\n\n.khv-cover::after {\n    z-index: 1;\n    background: linear-gradient(180deg, transparent 55%, rgba(0, 0, 0, .48));\n}\n\n.khv-cover .mobui-online__img {\n    position: absolute;\n    top: 0;\n    left: 0;\n    width: 100%;\n    height: 100%;\n    object-fit: cover;\n}\n\n.khv-cover .mobui-online__logo {\n    position: absolute;\n    z-index: 2;\n    top: 45%;\n    left: 50%;\n    max-width: 60%;\n    max-height: 72px;\n    object-fit: contain;\n    transform: translate(-50%, -50%);\n}\n\n.khv-title-scene {\n    --khv-title-gutter: 6.5vw;\n    --khv-title-top: 46vh;\n    --khv-title-art-height: 100vh;\n    --khv-title-logo-height: 16vh;\n    --khv-title-logo-width: 35vw;\n    --khv-title-actions-gap: 14px;\n    --khv-title-actions-height: 62px;\n    --khv-title-actions-inset: 7vh;\n    --khv-title-facts-bottom: calc(var(--khv-title-viewport-height, 100vh)\n        - var(--khv-title-actions-gap) - var(--khv-title-actions-height) - var(--khv-title-actions-inset));\n    --khv-title-description-lines: 3;\n    --khv-title-crop: center 30%;\n    --khv-title-shade: linear-gradient(90deg, rgba(8, 12, 17, .72), rgba(8, 12, 17, .30) 45%, rgba(8, 12, 17, .08) 80%),\n        linear-gradient(0deg, #1d1f20 0%, rgba(16, 20, 25, .75) 12%, transparent 65%);\n}\n\n@supports (height: clamp(1px, 2px, 3px)) {\n    .khv-title-scene {\n        --khv-title-actions-height: clamp(44px, 7.25vh, 62px);\n        --khv-title-actions-inset: clamp(24px, 7vh, 68px);\n        --khv-title-logo-width: min(35vw, 790px);\n    }\n}\n\n.khv-title-scene .khv-title-scene__story {\n    min-height: calc(var(--khv-title-facts-bottom) - var(--khv-title-top));\n}\n\n@media (orientation: landscape), (min-width: 960px) {\n    .khv-title-scene \u003E .khv-title-facts {\n        position: absolute;\n        z-index: 1;\n        top: var(--khv-title-facts-bottom);\n        right: var(--khv-title-gutter);\n        width: calc((100% - var(--khv-title-gutter) - var(--khv-title-gutter)) * .32);\n        transform: translateY(-100%);\n    }\n}\n\n.khv-title-scene .khv-title-scene__art {\n    position: absolute;\n    top: 0;\n    right: 0;\n    left: 0;\n    z-index: -1;\n    height: var(--khv-title-art-height);\n    width: 100%;\n    overflow: hidden;\n    pointer-events: none;\n    background-color: #1d1f20;\n    background-image: var(--khv-title-preview-art, none);\n    background-size: cover;\n    background-position: var(--khv-title-crop);\n}\n\n.khv-title-scene .khv-title-scene__art::after {\n    content: \u0022\u0022;\n    position: absolute;\n    top: 0;\n    right: 0;\n    bottom: 0;\n    left: 0;\n    background: var(--khv-title-shade);\n    pointer-events: none;\n}\n\n.khv-title-scene .khv-title-scene__art .khv-title-scene__image {\n    position: absolute;\n    top: 0;\n    left: 0;\n    width: 100%;\n    height: 100%;\n    object-fit: cover;\n    object-position: var(--khv-title-crop);\n}\n\n.activity[data-khv-title-exit] {\n    pointer-events: none;\n}\n\n.activity[data-khv-title-exit] \u003E .activity__body {\n    transform: none !important;\n}\n\n.activity[data-khv-title-exit=\u0022held\u0022] {\n    opacity: 1;\n    transition: none;\n}\n\n.activity[data-khv-title-enter] {\n    background: #1d1f20;\n    transition: none;\n}\n\n.activity[data-khv-title-enter=\u0022waiting\u0022] {\n    opacity: 0;\n    pointer-events: none;\n}\n\n.activity[data-khv-title-enter=\u0022fading\u0022] {\n    animation: khv-title-enter var(--khv-title-enter-duration, 260ms) ease-in-out both;\n}\n\n@keyframes khv-title-enter {\n    from { opacity: 0; }\n    to { opacity: 1; }\n}\n\n@media (prefers-reduced-motion: reduce) {\n    .activity[data-khv-title-enter=\u0022waiting\u0022] {\n        opacity: 1;\n        pointer-events: auto;\n    }\n\n    .activity[data-khv-title-enter=\u0022fading\u0022] {\n        animation: none;\n    }\n}\n\n.khv-title-scene__story {\n    position: relative;\n    box-sizing: border-box;\n    width: 100%;\n    max-width: 51vw;\n    max-width: min(51vw, 790px);\n    color: #f3f5f7;\n    font-size: 1rem;\n    font-size: clamp(12px, 1.05vw, 22px);\n    text-shadow: 0 2px 8px rgba(0, 0, 0, .65);\n}\n\n/* Scale above the 16px fallback on legacy Samsung and stop at 22px. */\n@supports not (font-size: clamp(12px, 1.05vw, 22px)) {\n    @media (min-width: 1524px) and (orientation: landscape) {\n        body.khv-tizen-4 .khv-title-scene__story { font-size: 1.05vw; }\n    }\n\n    @media (min-width: 2096px) and (orientation: landscape) {\n        body.khv-tizen-4 .khv-title-scene__story { font-size: 22px; }\n    }\n}\n\n.khv-title-scene__identity {\n    display: flex;\n    align-items: flex-end;\n    min-height: var(--khv-title-logo-height);\n}\n\n.khv-title-scene__title {\n    margin: 0;\n    font-size: 3em;\n    font-weight: 650;\n    line-height: 1.08;\n    overflow-wrap: break-word;\n    min-width: 0;\n}\n\n.khv-title-scene__title[hidden] {\n    display: none;\n}\n\n.khv-title-scene__logo {\n    display: block;\n    width: auto;\n    height: auto;\n    max-width: var(--khv-title-logo-width);\n    max-height: var(--khv-title-logo-height);\n    object-fit: contain;\n    object-position: left bottom;\n    filter: drop-shadow(0 3px 14px rgba(0, 0, 0, .35));\n}\n\n.khv-title-scene__meta {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: baseline;\n    margin: .9em 0 1.05em;\n    font-size: .94em;\n    line-height: 1.45;\n}\n\n.khv-title-scene__meta span \u002B span::before {\n    content: \u0022\u00B7\u0022;\n    margin: 0 .6em;\n    opacity: .6;\n}\n\n.khv-title-scene__overview {\n    display: -webkit-box;\n    overflow: hidden;\n    -webkit-box-orient: vertical;\n    -webkit-line-clamp: var(--khv-title-description-lines);\n    margin: 0;\n    font-size: calc(1em * var(--khv-description-scale, 1));\n    font-weight: 500;\n    line-height: 1.5;\n    overflow-wrap: break-word;\n}\n\n.khv-overview-trigger {\n    cursor: pointer;\n}\n\n.khv-overview-trigger.focus,\n.khv-overview-trigger:focus {\n    border-radius: 4px;\n    outline: 2px solid rgba(255, 255, 255, .85);\n    outline-offset: 4px;\n}\n\n.khv-title-facts.khv-glass-panel,\n.modal .modal__content.khv-glass-panel {\n    background: rgba(18, 20, 28, .92);\n    border: 1px solid rgba(255, 255, 255, .16);\n    border-radius: 1.7em;\n    box-shadow: 0 .8em 2.5em rgba(0, 0, 0, .22);\n}\n\n@supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {\n    body:not(.light--version):not([data-khv-perf=\u0022low\u0022]):not([data-khv-perf=\u0022ultra\u0022]) .khv-title-facts.khv-glass-panel,\n    body:not(.light--version):not([data-khv-perf=\u0022low\u0022]):not([data-khv-perf=\u0022ultra\u0022]) .modal .modal__content.khv-glass-panel {\n        background: rgba(18, 20, 28, .60);\n        -webkit-backdrop-filter: blur(18px) saturate(125%);\n        backdrop-filter: blur(18px) saturate(125%);\n    }\n}\n\n.khv-title-facts {\n    box-sizing: border-box;\n    min-width: 0;\n    margin: 0;\n    padding: .8em 1.5em;\n    font-size: .82em;\n}\n\n.khv-title-facts \u003E div {\n    display: flex;\n    padding: .85em 0;\n    border-bottom: 1px solid rgba(255, 255, 255, .1);\n    line-height: 1.45;\n}\n\n.khv-title-facts \u003E div:last-child {\n    border-bottom: 0;\n}\n\n.khv-title-facts dt {\n    width: 40%;\n    box-sizing: border-box;\n    flex: none;\n    padding-right: 1em;\n    color: #dce1e7;\n    font-size: .9em;\n    font-weight: 400;\n    overflow-wrap: break-word;\n}\n\n.khv-title-facts dd {\n    min-width: 0;\n    margin: 0;\n    color: #f5f7fa;\n    font-size: .95em;\n    font-weight: 500;\n    overflow-wrap: break-word;\n}\n\n@media (max-width: 1100px) {\n    .khv-title-facts { padding: .6em .95em; font-size: .9em; }\n    .khv-title-facts \u003E div { padding-block: .58em; }\n}\n\n@media (max-width: 480px) {\n    .modal .modal__content.khv-glass-panel { border-radius: 1.7em 1.7em 0 0; }\n}\n\n.khv-description-dialog {\n    margin: 0;\n    font-size: 1.35em;\n    font-size: calc(clamp(20px, 1.48vw, 32px) * var(--khv-description-scale, 1));\n    line-height: 1.6;\n    overflow-wrap: break-word;\n    white-space: pre-wrap;\n}\n\n@media (max-height: 560px) and (orientation: landscape) {\n    .khv-title-scene {\n        --khv-title-top: 39vh;\n        --khv-title-logo-height: 14vh;\n        --khv-title-actions-gap: 10px;\n        --khv-title-description-lines: 2;\n    }\n}\n\n@supports not (height: clamp(1px, 2px, 3px)) {\n    @media (max-height: 600px) {\n        .khv-title-scene { --khv-title-actions-height: 44px; }\n    }\n}\n\n@media (max-width: 959px) and (orientation: portrait) {\n    .khv-title-scene {\n        --khv-title-gutter: 16px;\n        --khv-title-top: 48vh;\n        --khv-title-art-height: 87vh;\n        --khv-title-logo-height: 64px;\n        --khv-title-logo-width: 78vw;\n        --khv-title-actions-height: 48px;\n        --khv-title-actions-inset: 22px;\n        --khv-title-crop: center top;\n        --khv-title-shade: linear-gradient(180deg, transparent 31%, rgba(16, 20, 25, .44) 62%, #1d1f20 100%);\n    }\n\n    @supports (height: clamp(1px, 2px, 3px)) {\n        .khv-title-scene {\n            --khv-title-top: clamp(170px, 96vw, 50vh);\n            --khv-title-art-height: min(150vw, 87vh);\n            --khv-title-logo-height: clamp(56px, 17vw, 100px);\n        }\n    }\n\n    .khv-title-scene__story {\n        max-width: 100%;\n        font-size: clamp(14px, 2.65vw, 18px);\n    }\n\n    .khv-title-scene__title {\n        font-size: 2.2em;\n    }\n}\n\n@media (max-width: 959px) and (max-height: 660px) and (orientation: portrait) {\n    .khv-title-scene {\n        --khv-title-top: 39vh;\n        --khv-title-actions-gap: 10px;\n        --khv-title-actions-height: 44px;\n        --khv-title-description-lines: 2;\n    }\n}\n",
"hero":".khv-hero {\n    position: relative;\n    display: flex;\n    align-items: flex-end;\n    box-sizing: border-box;\n    width: 100%;\n    min-height: 28em;\n    min-height: max(28em, 79vh);\n    margin-bottom: .9em;\n    color: #fff;\n    touch-action: pan-y;\n}\n\n.activity.khv-hero-opening.activity--load \u003E .activity__body {\n    opacity: 1;\n    transition: none;\n}\n\n.activity.khv-hero-opening.activity--load \u003E .activity__loader,\n.khv-hero .khv-hero__controls[hidden],\n.khv-hero[aria-busy=\u0022true\u0022] .khv-hero__story \u003E :not(.khv-hero__skeleton),\n.khv-hero[aria-busy=\u0022true\u0022] .mobui-hero__badges,\n.khv-hero[aria-busy=\u0022true\u0022] .mobui-hero__rating,\n.khv-hero[aria-busy=\u0022true\u0022] .khv-hero__art {\n    display: none !important;\n}\n\n.khv-hero[aria-busy=\u0022true\u0022] .khv-hero__backdrop {\n    background: linear-gradient(130deg, #23282e, #303842 46%, #202429 82%);\n}\n\n.khv-hero__skeleton span {\n    display: block;\n    height: .85em;\n    width: min(24em, 78%);\n    margin-bottom: .75em;\n    border-radius: .6em;\n    background: rgba(236, 244, 255, .13);\n}\n\n.khv-hero__skeleton span:first-child {\n    width: min(14em, 65%);\n    height: 2em;\n    margin-bottom: 1.35em;\n}\n\n.khv-hero__skeleton span:nth-child(3) {\n    width: min(18em, 62%);\n}\n\n.khv-hero__skeleton span:last-child {\n    width: 8em;\n    height: 2.75em;\n    margin: 1.15em 0 0;\n    border-radius: 2em;\n}\n\n.khv-hero__backdrop {\n    position: absolute;\n    top: 0;\n    right: 0;\n    bottom: 0;\n    left: 0;\n    overflow: hidden;\n    background: #151e21;\n    pointer-events: none;\n}\n\n.khv-hero__backdrop::after {\n    content: \u0022\u0022;\n    position: absolute;\n    top: 0;\n    right: 0;\n    bottom: 0;\n    left: 0;\n    background: radial-gradient(ellipse at 9% 68%, rgba(8, 13, 17, .74), rgba(8, 13, 17, .25) 42%, transparent 72%),\n        linear-gradient(180deg, rgba(7, 10, 13, .46), transparent 21%, transparent 45%, rgba(15, 20, 23, .45) 75%, #1c1e1f);\n}\n\n.khv-hero__image {\n    position: absolute;\n    top: 0;\n    left: 0;\n    height: 100%;\n    width: 100%;\n    object-fit: cover;\n    object-position: center 32%;\n}\n\n.khv-hero__image--portrait {\n    object-position: center;\n}\n\n.khv-hero__image--placeholder {\n    background: #151e21;\n}\n\n.khv-hero__image--fade,\n.khv-hero__copy--fade,\n.khv-hero__copy--outgoing {\n    animation: khv-hero-crossfade var(--khv-hero-crossfade, 700ms) ease-in-out both;\n}\n\n@keyframes khv-hero-crossfade {\n    from { opacity: 0; }\n    to { opacity: 1; }\n}\n\n.khv-hero [hidden] {\n    display: none;\n}\n\n.khv-hero .mobui-hero__badges,\n.khv-hero .mobui-hero__rating {\n    display: none;\n}\n\n.khv-hero__content {\n    position: relative;\n    box-sizing: border-box;\n    display: flex;\n    flex-wrap: wrap;\n    justify-content: space-between;\n    align-items: flex-end;\n    width: 100%;\n    padding: 5.5em 6.5vw 3.7em;\n}\n\n.khv-hero__story {\n    width: 29em;\n    max-width: 100%;\n}\n\n.khv-hero__copy {\n    position: relative;\n}\n\n.khv-hero__copy-body {\n    display: flow-root;\n}\n\n.khv-hero__copy--outgoing {\n    position: absolute;\n    bottom: 0;\n    right: 0;\n    left: 0;\n    pointer-events: none;\n    animation-direction: reverse;\n}\n\n.khv-hero__title {\n    position: relative;\n    max-width: 100%;\n    margin: 0 0 .42em;\n    font-size: 3.5em;\n    font-size: clamp(2.15em, 3.8vw, 4.1em);\n    font-weight: 690;\n    line-height: 1.04;\n    letter-spacing: -.023em;\n    overflow-wrap: break-word;\n    text-shadow: 0 .07em .27em rgba(0, 0, 0, .65);\n}\n\n.khv-hero__title--wordmark \u003E span {\n    position: absolute;\n    width: 1px;\n    height: 1px;\n    padding: 0;\n    overflow: hidden;\n    clip: rect(0, 0, 0, 0);\n    white-space: nowrap;\n}\n\n.khv-hero__wordmark {\n    display: block;\n    width: 100%;\n    max-width: 29vw;\n    height: 1.95em;\n    object-fit: contain;\n    object-position: left center;\n    filter: drop-shadow(0 .07em .13em rgba(0, 0, 0, .34));\n}\n\n.khv-hero__meta {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: baseline;\n    color: #f2f3f2;\n    font-size: .82em;\n    font-weight: 550;\n    text-shadow: 0 1px 3px rgba(0, 0, 0, .8);\n}\n\n.khv-hero__meta \u003E span {\n    margin-right: .9em;\n}\n\n.khv-hero__rating {\n    color: #ffe0a3;\n}\n\n.khv-hero--monochrome {\n    --khv-hero-saturation: 0;\n}\n\n.khv-hero--monochrome.khv-hero--focused {\n    --khv-hero-saturation: 1;\n}\n\n.khv-hero--monochrome:focus-within {\n    --khv-hero-saturation: 1;\n}\n\n@media (hover: hover) {\n    .khv-hero--monochrome:hover {\n        --khv-hero-saturation: 1;\n    }\n}\n\n.khv-hero--monochrome .khv-hero__image,\n.khv-hero--monochrome .khv-hero__title,\n.khv-hero--monochrome .khv-hero__rating,\n.khv-hero--monochrome .mobui-hero__rating {\n    -webkit-filter: saturate(var(--khv-hero-saturation));\n    filter: saturate(var(--khv-hero-saturation));\n}\n\n@media (prefers-reduced-motion: no-preference) {\n    .khv-hero--monochrome .khv-hero__image,\n    .khv-hero--monochrome .khv-hero__title,\n    .khv-hero--monochrome .khv-hero__rating,\n    .khv-hero--monochrome .mobui-hero__rating {\n        transition: filter .25s ease;\n    }\n}\n\n.khv-hero__synopsis {\n    max-width: 45ch;\n    margin: .84em 0 0;\n    overflow: hidden;\n    color: #f0f2f2;\n    line-height: 1.55;\n    max-height: 6.2em;\n    display: -webkit-box;\n    -webkit-box-orient: vertical;\n    -webkit-line-clamp: 4;\n    text-shadow: 0 1px 4px rgba(0, 0, 0, .84);\n}\n\n.khv-hero__actions {\n    display: flex;\n    align-items: center;\n    margin-top: 1.35em;\n}\n\n.khv-hero .khv-hero__play {\n    display: inline-flex;\n    justify-content: center;\n    align-items: center;\n    min-height: 3.05em;\n    padding: 0 1.65em;\n    border: 0;\n    border-radius: 999px;\n    background: #f6f1f3;\n    color: #231f24;\n    font-weight: 650;\n}\n\n.khv-hero .khv-hero__play::before {\n    content: \u0022\u0022;\n    display: block;\n    width: 0;\n    height: 0;\n    margin-right: .56em;\n    border-top: .34em solid transparent;\n    border-bottom: .34em solid transparent;\n    border-left: .52em solid currentColor;\n}\n\n.khv-hero .khv-hero__play:hover {\n    background: #fff;\n}\n\n.khv-hero__secondary {\n    display: inline-flex;\n    align-items: center;\n    margin-left: .65em;\n    border: 1px solid rgba(255, 255, 255, .22);\n    border-radius: 999px;\n    background: rgba(23, 39, 44, .7);\n}\n\n.khv-hero .khv-hero__bookmark,\n.khv-hero .khv-hero__info {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    min-width: 44px;\n    min-height: 44px;\n    padding: 0;\n    border: 0;\n    border-radius: 999px;\n    background: transparent;\n    font-size: 1.14em;\n}\n\n.khv-hero .khv-hero__bookmark:hover,\n.khv-hero .khv-hero__info:hover {\n    background: rgba(255, 255, 255, .12);\n}\n\n.khv-hero__info-icon {\n    box-sizing: border-box;\n    display: inline-flex;\n    width: .91em;\n    height: .91em;\n    align-items: center;\n    justify-content: center;\n    border: 1px solid currentColor;\n    border-radius: 50%;\n    font-size: .9em;\n    font-weight: 600;\n    line-height: 1;\n}\n\n.khv-hero__controls {\n    display: flex;\n    align-items: center;\n    flex: 0 1 auto;\n    margin-top: .65em;\n}\n\n.khv-hero .khv-hero__step,\n.khv-hero .khv-hero__pause {\n    width: 2em;\n    padding: 0;\n    border-color: transparent;\n    border-radius: .55em;\n    background: transparent;\n    color: #fff;\n    font-size: 1.17em;\n}\n\n.khv-hero .khv-hero__step:hover,\n.khv-hero .khv-hero__pause:hover {\n    background-color: rgba(255, 255, 255, .17);\n}\n\n.khv-hero__position {\n    display: flex;\n    align-items: center;\n}\n\n.khv-hero__mark {\n    display: block;\n    width: 1.25em;\n    height: .28em;\n    margin: 0 .19em;\n    border-radius: .16em;\n    background: rgba(230, 240, 245, .4);\n}\n\n.khv-hero__mark--current {\n    width: 2.75em;\n    background: #f5f7f7;\n}\n\n@media (min-width: 641px) and (min-height: 360px) {\n    .khv-hero-wrap {\n        padding-top: 0;\n    }\n\n    .khv-hero-wrap .activity--active \u003E .activity__body {\n        transform: none !important;\n    }\n\n    .khv-hero-scroll {\n        height: 100vh !important;\n        -webkit-mask-image: none;\n        mask-image: none;\n    }\n\n    .khv-hero-scroll \u003E .scroll__content {\n        padding-top: 0;\n    }\n\n}\n\n@media (max-width: 640px) {\n    .khv-hero {\n        min-height: 22em;\n        min-height: max(22em, 57vh);\n        margin-bottom: .85em;\n    }\n\n    .khv-hero__image:not(.khv-hero__image--portrait) {\n        object-position: center 25%;\n    }\n\n    .khv-hero__backdrop::after {\n        background: linear-gradient(0deg, #151e21 5%, rgba(13, 20, 25, .87) 37%, rgba(13, 20, 25, .04) 87%);\n    }\n\n    .khv-hero__content {\n        padding: 5em 1em 1em;\n    }\n\n    .khv-hero__wordmark {\n        max-width: 62vw;\n    }\n\n    .khv-hero__synopsis {\n        max-height: 3.1em;\n        -webkit-line-clamp: 2;\n    }\n\n    .khv-hero__mark {\n        width: .65em;\n    }\n\n    .khv-hero__mark--current {\n        width: 1.6em;\n    }\n}\n\n@media (max-width: 560px) and (orientation: portrait) {\n    .khv-hero {\n        width: calc(100% - 1.7em);\n        min-height: 0;\n        margin: 0 .85em .85em;\n        padding-bottom: 3.25em;\n    }\n\n    .khv-hero__backdrop {\n        bottom: 3.25em;\n        border-radius: 1.1em;\n    }\n\n    .khv-hero__poster {\n        display: block;\n        object-position: center;\n    }\n\n    .khv-hero__backdrop::after {\n        background: linear-gradient(0deg, rgba(10, 15, 19, .87), rgba(10, 15, 19, .24) 33%, transparent 61%);\n    }\n\n    .khv-hero__content {\n        min-height: min(118vw, 63vh);\n        padding: 3.3em .85em 1em;\n    }\n\n    .khv-hero__actions {\n        margin-top: .7em;\n    }\n\n    .khv-hero__synopsis {\n        display: none;\n    }\n\n    .khv-hero__controls {\n        position: absolute;\n        top: 100%;\n        left: 50%;\n        margin-top: .36em;\n        padding: 0 .25em;\n        border: 1px solid rgba(255, 255, 255, .14);\n        border-radius: 2em;\n        background: #202527;\n        transform: translateX(-50%);\n    }\n}\n\n/* Apple TV hero presentation */\n@media(min-width:641px) and (min-height:360px){\nbody.khv-hero-home.agnative-has-hero .activity--active\u003E.activity__slides\u003E.scroll--mask,body.khv-hero-home.agnative-has-hero .activity--active\u003E.scroll--mask{mask-image:none!important;-webkit-mask-image:none!important;}\nbody.khv-hero-home .kinohab-home-scroll{width:100%!important;min-width:0!important;mask-image:none!important;-webkit-mask-image:none!important;}\nbody.khv-hero-home .kinohab-home-scroll\u003E.scroll__body{width:100%!important;min-width:0!important;}\nbody.khv-hero-home .kinohab-home-content{width:100%!important;box-sizing:border-box;min-width:0!important;padding-top:0!important;padding-left:0!important;padding-right:0!important;}\nbody.khv-hero-home .khv-hero{--kinohab-unit:.0651041667vw;--khv-studio-slot:129px;--khv-hero-bottom:calc(70 * var(--kinohab-unit));--khv-hero-solo-bottom:4.6vh;display:flex!important;flex-direction:column;justify-content:flex-end;position:relative;box-sizing:border-box;width:100%!important;height:auto!important;min-height:100vh;margin:0!important;padding:calc(120 * var(--kinohab-unit)) 6.5104167vw var(--khv-hero-solo-bottom)!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;transform:none!important;isolation:isolate;overflow:visible!important;}\n@supports (height: clamp(1px, 2px, 3px)) {\n    body.khv-hero-home .khv-hero {\n        --khv-studio-slot: calc(clamp(72px, 7.55vw, 140px) \u002B 24px);\n        --khv-hero-solo-bottom: clamp(24px, 4.6vh, 56px);\n    }\n}\nbody.khv-hero-home .khv-hero[data-khv-hero-align=\u0022top\u0022]{justify-content:flex-start;}\nbody.khv-hero-home .khv-hero[data-khv-hero-align=\u0022center\u0022]{justify-content:center;}\nbody.khv-hero-home .khv-hero::before{display:none!important;content:none!important;}\nbody.khv-hero-home .khv-hero .kinohab-home-art{position:absolute;top:0;left:0;width:100%;height:100vh;min-height:100%;overflow:hidden;z-index:0;mask-image:linear-gradient(180deg,#000 0,#000 66%,transparent 96%);-webkit-mask-image:linear-gradient(180deg,#000 0,#000 66%,transparent 96%);pointer-events:none;}\nbody.khv-hero-home .khv-hero .kinohab-home-art::after{content:\u0022\u0022;position:absolute;top:0;right:0;bottom:0;left:0;z-index:1;background:linear-gradient(180deg,transparent,transparent 46%,rgba(7,7,9,.3) 66%,rgba(7,7,9,.7) 88%,rgba(7,7,9,.9)),radial-gradient(125% 85% at 0 100%,rgba(7,7,9,.5),transparent 58%);}\nbody.khv-hero-home .khv-hero .agnative-hero__bg{height:auto!important;width:100%!important;min-height:100%!important;object-fit:cover!important;object-position:center top!important;border-radius:0!important;}\nbody.khv-hero-home .khv-hero .agnative-hero__trailer{border-radius:0!important;mask-image:linear-gradient(180deg,#000 0,#000 66%,transparent 96%);}\nbody.khv-hero-home .khv-hero .agnative-hero__content,body.khv-hero-home .khv-hero[data-khv-hero-align] .agnative-hero__content{position:relative!important;inset:auto!important;transform:none!important;width:100%;max-width:calc(720 * var(--kinohab-unit));min-width:0;z-index:2;}\nbody.khv-hero-home .khv-hero .agnative-hero__logo{display:block;width:calc(420 * var(--kinohab-unit))!important;height:calc(150 * var(--kinohab-unit))!important;max-height:none!important;max-width:100%!important;object-fit:contain!important;object-position:left center;margin:0 0 calc(18 * var(--kinohab-unit))!important;}\nbody.khv-hero-home .khv-hero .agnative-hero__title{font-size:2.8em!important;font-weight:650!important;line-height:1.08!important;letter-spacing:-.025em!important;margin:0 0 .7em!important;overflow-wrap:break-word;}\nbody.khv-hero-home .khv-hero .agnative-hero__year{display:flex;align-items:center;flex-wrap:wrap;gap:calc(8 * var(--kinohab-unit));font-size:calc(11 * var(--kinohab-unit))!important;font-weight:500!important;line-height:1!important;letter-spacing:.14em;margin:0 0 calc(14 * var(--kinohab-unit))!important;-webkit-text-stroke:calc(2 * var(--kinohab-unit)) rgba(0,0,0,.42);paint-order:stroke fill;text-shadow:0 1px 3px rgba(0,0,0,.66);}\nbody.khv-hero-home .khv-hero .kinohab-home-rating,body.khv-hero-home .khv-hero .kinohab-home-year{display:inline-flex;align-items:center;gap:calc(5 * var(--kinohab-unit));}\nbody.khv-hero-home .khv-hero .agnative-hero__year svg{width:calc(13 * var(--kinohab-unit));height:calc(13 * var(--kinohab-unit));}\nbody.khv-hero-home .khv-hero .kinohab-home-rating svg{color:#f5c518;}\nbody.khv-hero-home .khv-hero .kinohab-home-separator{width:2px;height:2px;background:rgba(255,255,255,.4);border-radius:50%;}\nbody.khv-hero-home .khv-hero .kinohab-home-quality{text-transform:uppercase;letter-spacing:.1em;}\nbody.khv-hero-home .khv-hero .kinohab-home-quality--cam{border:1px solid rgba(248,113,113,.55);color:#fca5a5;background:rgba(220,38,38,.18);padding:3px 8px;border-radius:4px;}\nbody.khv-hero-home .khv-hero .agnative-hero__overview{width:100%;max-width:calc(460 * var(--kinohab-unit));font-size:calc(15.5 * var(--kinohab-unit))!important;font-weight:400!important;line-height:1.6!important;-webkit-line-clamp:4!important;margin:0 0 calc(24 * var(--kinohab-unit))!important;color:#ededf0;-webkit-text-stroke:calc(2.5 * var(--kinohab-unit)) rgba(0,0,0,.42);paint-order:stroke fill;text-shadow:0 1px 3px rgba(0,0,0,.72),0 2px 16px rgba(0,0,0,.55);}\nbody.khv-hero-home .khv-hero .kinohab-home-actions{display:flex;flex-wrap:wrap;align-items:center;gap:calc(12 * var(--kinohab-unit));}\nbody.khv-hero-home .khv-hero .agnative-hero__play.selector{position:relative!important;inset:auto!important;display:inline-flex!important;align-items:center;justify-content:center;gap:calc(10 * var(--kinohab-unit));min-width:calc(132 * var(--kinohab-unit));height:calc(52 * var(--kinohab-unit));min-height:0;padding:0 calc(28 * var(--kinohab-unit))!important;font:inherit!important;font-size:calc(14 * var(--kinohab-unit))!important;font-weight:600!important;border-radius:999px!important;letter-spacing:.04em;text-transform:uppercase;color:#1a1014!important;background:#f4eef0!important;box-shadow:none!important;border:0!important;}\nbody.khv-hero-home .khv-hero .kinohab-home-play-icon{display:flex;width:calc(14 * var(--kinohab-unit));height:calc(14 * var(--kinohab-unit));}\nbody.khv-hero-home .khv-hero .kinohab-home-play-icon svg{width:100%;height:100%;}\nbody.khv-hero-home .khv-hero .agnative-hero__play.selector.focus,body.khv-hero-home .khv-hero .agnative-hero__play.selector.hover{color:#1a1014!important;background:#fff!important;box-shadow:0 0 0 2px rgba(255,255,255,.6)!important;transform:none!important;}\nbody.khv-hero-home .khv-hero .kinohab-home-actions__secondary{display:inline-flex;align-items:center;gap:calc(8 * var(--kinohab-unit));border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);border-radius:999px;padding:calc(6 * var(--kinohab-unit)) calc(16 * var(--kinohab-unit));box-shadow:0 12px 34px -10px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.22);}\nbody.khv-hero-home .khv-hero .kinohab-home-actions__secondary button{display:flex;align-items:center;justify-content:center;appearance:none;border:0;background:none;color:#fff;padding:0;width:calc(36 * var(--kinohab-unit));height:calc(36 * var(--kinohab-unit));min-width:0;min-height:0;border-radius:999px;cursor:pointer;}\nbody.khv-hero-home .khv-hero .kinohab-home-actions__secondary svg{width:calc(14 * var(--kinohab-unit));height:calc(14 * var(--kinohab-unit));}\nbody.khv-hero-home .khv-hero .kinohab-home-actions__secondary button\u002Bbutton{position:relative;}\nbody.khv-hero-home .khv-hero .kinohab-home-actions__secondary button\u002Bbutton::before{content:\u0022\u0022;position:absolute;left:calc(-4 * var(--kinohab-unit));height:calc(20 * var(--kinohab-unit));width:1px;background:rgba(255,255,255,.22);}\nbody.khv-hero-home .khv-hero .kinohab-home-actions__secondary button.focus,body.khv-hero-home .khv-hero .kinohab-home-actions__secondary button.hover{background:rgba(255,255,255,.08);outline:2px solid rgba(255,255,255,.7);}\nbody.khv-hero-home .khv-hero .kinohab-home-slides{position:absolute;right:6.5104167vw;bottom:calc(73 * var(--kinohab-unit));z-index:3;display:flex;align-items:center;gap:calc(4 * var(--kinohab-unit));}\nbody.khv-hero-home .khv-hero .kinohab-home-slides[hidden]{display:none!important;}\nbody.khv-hero-home .khv-hero .agnative-hero__indicators{position:static!important;display:flex;align-items:center;gap:calc(4 * var(--kinohab-unit));transform:none!important;background:none!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;padding:0!important;}\nbody.khv-hero-home .khv-hero .agnative-hero__indicator{display:flex;align-items:center;justify-content:center;appearance:none;border:0;width:calc(30 * var(--kinohab-unit))!important;height:calc(44 * var(--kinohab-unit))!important;min-height:0;padding:0!important;border-radius:0!important;background:none!important;transform:none!important;}\nbody.khv-hero-home .khv-hero .agnative-hero__indicator,body.khv-hero-home .khv-hero .agnative-hero__indicator.agnative-hero__indicator--active,body.khv-hero-home .khv-hero .agnative-hero__indicator:hover,body.khv-hero-home .khv-hero .agnative-hero__indicator.hover,body.khv-hero-home .khv-hero .agnative-hero__indicator.focus{background:none!important;box-shadow:none!important;border:0!important;outline:none!important;}\nbody.khv-hero-home .khv-hero .agnative-hero__indicator--active{width:calc(64 * var(--kinohab-unit))!important;}\nbody.khv-hero-home .khv-hero .kinohab-home-slide-track{position:relative;width:calc(22 * var(--kinohab-unit));height:calc(6 * var(--kinohab-unit));border-radius:999px;background:rgba(255,255,255,.32);overflow:hidden;}\nbody.khv-hero-home .khv-hero .agnative-hero__indicator--active .kinohab-home-slide-track{width:calc(54 * var(--kinohab-unit));background:rgba(255,255,255,.24);}\nbody.khv-hero-home .khv-hero .kinohab-home-slide-fill{display:none;position:absolute;inset:0 auto 0 0;width:100%;border-radius:inherit;background:#fff;transform-origin:left;animation:kinohab-slide-progress var(--kinohab-hero-duration,15s) linear both;}\nbody.khv-hero-home .khv-hero .agnative-hero__indicator--active .kinohab-home-slide-fill{display:block;}\n@keyframes kinohab-slide-progress{from{transform:scaleX(0)}\nto{transform:scaleX(1)}\n}\nbody.khv-hero-home .khv-hero .kinohab-home-pause{display:flex;align-items:center;justify-content:center;position:static;width:calc(44 * var(--kinohab-unit));height:calc(44 * var(--kinohab-unit));min-width:0;min-height:0;padding:0;border:0;background:none;color:white;cursor:pointer;border-radius:8px;}\nbody.khv-hero-home .khv-hero .kinohab-home-pause svg{width:calc(17 * var(--kinohab-unit));height:calc(17 * var(--kinohab-unit));}\nbody.khv-hero-home .khv-hero .kinohab-home-pause.focus{outline:2px solid #fff;outline-offset:3px;}\nbody.khv-hero-home .khv-hero .agnative-hero__indicator.focus .kinohab-home-slide-track,body.khv-hero-home .khv-hero .agnative-hero__indicator.hover .kinohab-home-slide-track{outline:2px solid #fff;outline-offset:3px;}\nbody.khv-hero-home .khv-hero .agnative-hero__indicator:focus-visible .kinohab-home-slide-track{outline:2px solid #fff;outline-offset:3px;}\nbody.khv-hero-home .khv-hero .kinohab-home-pause[hidden]{display:none!important;}\n@supports(backdrop-filter:blur(1px)){body.khv-hero-home .khv-hero .kinohab-home-actions__secondary{backdrop-filter:blur(28px) saturate(180%);-webkit-backdrop-filter:blur(28px) saturate(180%);}\n}\nbody.khv-hero-home[data-khv-perf=\u0022low\u0022] .kinohab-home-actions__secondary,body.khv-hero-home[data-khv-perf=\u0022ultra\u0022] .kinohab-home-actions__secondary{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;background:#30343a!important;}\n@media (max-height: 600px) {\n    body.khv-hero-home .khv-hero {\n        --kinohab-unit: .125vh;\n        --khv-hero-bottom: 5vh;\n        padding-top: 11vh !important;\n    }\n\n    @supports (height: clamp(1px, 2px, 3px)) {\n        body.khv-hero-home .khv-hero {\n            --kinohab-unit: min(.0651041667vw, .125vh);\n            --khv-hero-bottom: clamp(18px, 5vh, 40px);\n            padding-top: clamp(44px, 11vh, 70px) !important;\n        }\n    }\n\n    body.khv-hero-home .khv-hero .agnative-hero__title:not(.khv-hero__title--wordmark) \u003E span {\n        display: -webkit-box;\n        -webkit-box-orient: vertical;\n        -webkit-line-clamp: 2;\n        overflow: hidden;\n    }\n\n    body.khv-hero-home .khv-hero .agnative-hero__year {\n        font-size: 9px !important;\n        font-size: max(9px, calc(11 * var(--kinohab-unit))) !important;\n    }\n\n    body.khv-hero-home .khv-hero .agnative-hero__overview {\n        font-size: 11px !important;\n        font-size: max(11px, calc(15.5 * var(--kinohab-unit))) !important;\n    }\n\n    body.khv-hero-home .khv-hero .agnative-hero__play.selector {\n        font-size: 10px !important;\n        font-size: max(10px, calc(14 * var(--kinohab-unit))) !important;\n    }\n\n    body.khv-hero-home .khv-hero .kinohab-home-slides {\n        bottom: var(--khv-hero-bottom);\n    }\n}\n@media(max-width:639px){body.khv-hero-home .khv-hero{min-height:0;padding:84px 16px 4px!important;display:block!important;isolation:isolate;}\nbody.khv-hero-home .khv-hero .kinohab-home-art{position:relative;aspect-ratio:3/4;height:auto;border-radius:18px;mask-image:none;-webkit-mask-image:none;}\nbody.khv-hero-home .khv-hero .agnative-hero__bg{height:100%!important;}\nbody.khv-hero-home .khv-hero .kinohab-home-art::after{background:linear-gradient(180deg,transparent,transparent 36%,rgba(7,7,9,.55) 58%,rgba(7,7,9,.9) 80%,rgba(7,7,9,.97));}\nbody.khv-hero-home .khv-hero .agnative-hero__content{position:absolute!important;left:34px!important;right:34px!important;bottom:70px!important;width:auto!important;display:flex;flex-direction:column;align-items:center;text-align:center;}\nbody.khv-hero-home .khv-hero .agnative-hero__logo{width:72%!important;height:80px!important;max-width:260px!important;object-position:center bottom!important;margin-bottom:10px!important;}\nbody.khv-hero-home .khv-hero .agnative-hero__year{justify-content:center;}\nbody.khv-hero-home .khv-hero .agnative-hero__overview{display:none!important;}\nbody.khv-hero-home .khv-hero .kinohab-home-slides{position:relative;right:auto;bottom:auto;justify-content:center;margin-top:8px;}\nbody.khv-hero-home .khv-hero .agnative-hero__indicator{width:22px!important;height:36px!important;}\nbody.khv-hero-home .khv-hero .agnative-hero__indicator--active{width:46px!important;}\nbody.khv-hero-home .khv-hero .kinohab-home-slide-track{width:14px;height:5px;}\nbody.khv-hero-home .khv-hero .agnative-hero__indicator--active .kinohab-home-slide-track{width:38px;}\nbody.khv-hero-home .khv-hero .kinohab-home-actions{flex-wrap:nowrap;gap:8px;}\nbody.khv-hero-home .khv-hero .agnative-hero__play.selector{min-width:0;padding:0 18px!important;}\nbody.khv-hero-home .khv-hero .kinohab-home-actions__secondary{padding:6px 10px;}\n}\n@media(prefers-reduced-motion:reduce){body.khv-hero-home .khv-hero *{animation:none!important;transition:none!important;}\n}\nbody.khv-hero-home .khv-hero.khv-hero--with-studios{min-height:calc(100vh - var(--khv-studio-slot));padding-bottom:var(--khv-hero-bottom)!important;}\nbody.khv-hero-home .khv-hero:not(.khv-hero--with-studios) .kinohab-home-slides{bottom:var(--khv-hero-solo-bottom);}\nbody.khv-hero-home .khv-hero{align-items:flex-start;}\n.khv-hero-home .khv-hero .khv-hero__content{padding:0;}\n.khv-hero-home .khv-hero .khv-hero__controls{margin:0;}\n.khv-hero-home .khv-hero__wordmark[hidden],.khv-hero-home .khv-hero__pause[hidden]{display:none!important;}\n.khv-hero-home .khv-hero[data-khv-running=\u0022false\u0022] .kinohab-home-slide-fill{animation-play-state:paused;}\n.khv-hero-home .khv-hero[data-khv-auto=\u0022false\u0022] .kinohab-home-slide-fill{animation:none;}\n.khv-hero-home .khv-hero__mark{margin:0;}\n}\n\n/* Fluidity mobile hero */\n@media (max-width:640px) {\n.khv-hero .khv-hero__backdrop { position: relative;width: 100%;aspect-ratio: 354 / 532;border-radius: 24px;background: rgba(255,255,255,0.06); aspect-ratio:auto; }\n.khv-hero .khv-hero__backdrop::after { content: \u0027\u0027;position: absolute;inset: 0;border-radius: 24px;box-shadow: inset 0 2px 4px rgba(255,255,255,0.2),inset 0 4px 16px rgba(0,0,0,0.08);pointer-events: none; pointer-events:none; }\n.khv-hero .khv-hero__backdrop::before { content: \u0027\u0027;position: absolute;inset: 0;z-index: 1;border-radius: 24px;border: 1px solid rgba(255,255,255,0.48);mix-blend-mode: overlay;pointer-events: none; pointer-events:none; }\n.khv-hero .mobui-hero__badges { position: absolute;left: 20px;top: 20px;display: flex;gap: 8px;z-index: 2; }\n.khv-hero .mobui-hero__rating { position: absolute;right: 20px;top: 20px;z-index: 2; }\n.khv-hero .khv-hero__controls { display: flex;align-items: center;gap: 12px;width: max-content;margin: 0 auto;padding: 8px 13px;border-radius: 999px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px); max-width:100%; gap:0; }\n.khv-hero{width:calc(100% - 48px);margin:0 24px 1.4em;padding-bottom:58px;}\n.khv-hero .khv-hero__backdrop{position:absolute;bottom:58px;height:auto;}\n.khv-hero .khv-hero__content{min-height:0;padding:0;aspect-ratio:354/532;}\n.khv-hero .khv-hero__story{width:100%;align-self:flex-end;padding:1.25em;}\n.khv-hero .khv-hero__meta,.khv-hero .khv-hero__synopsis{display:none;}\n.khv-hero .khv-hero__title{max-width:100%;text-align:center;margin:0 0 1.2em;}\n.khv-hero .khv-hero__wordmark{height:auto;width:82%;max-width:none;max-height:22vh;object-position:center;margin:0 auto;}\n.khv-hero .khv-hero__poster{display:block;}\n.khv-hero .khv-hero__controls{top:auto;bottom:0;left:50%;padding:0 .45em;transform:translateX(-50%);}\n.khv-hero .khv-hero__actions{justify-content:space-between;margin:0;}\n.khv-hero .khv-hero__play{min-height:44px;padding:0 1em;}\n.khv-hero .khv-hero__secondary{margin-left:.4em;}\n.khv-hero .khv-hero__secondary button{min-width:40px;}\n.khv-hero .khv-hero__dot{min-width:23px;min-height:44px;padding:0;border:0;background:transparent;}\n.khv-hero .khv-hero__dot:hover{background:rgba(255,255,255,.08);}\n.khv-hero .khv-hero__dot:first-child{margin:0;}\n.khv-hero .khv-hero__mark{width:6px;height:6px;border-radius:99px;margin:auto;}\n.khv-hero .agnative-hero__indicator--active .khv-hero__mark{width:16px;height:6px;background:#fff;}\n.khv-hero .kinohab-home-slide-fill{display:none;}\n.khv-hero .mobui-hero__badges,.khv-hero .mobui-hero__rating{display:flex;box-sizing:border-box;padding:6px 11px;background:rgba(26,27,28,.78);border:1px solid rgba(255,255,255,.12);border-radius:12px;color:#fff;font-size:12px;font-weight:600;}\n.khv-hero .mobui-hero__rating[hidden],.khv-hero .khv-hero__poster[hidden]{display:none;}\n}\n\n@media (max-width: 640px) and (orientation: portrait) {\n    .khv-hero {\n        --khv-mobile-studio-slot: 0px;\n        margin-bottom: 12px;\n    }\n\n    .khv-hero--with-studios {\n        --khv-mobile-studio-slot: 88px;\n    }\n\n    .khv-hero .khv-hero__content {\n        min-height: calc(var(--khv-mobile-stage, 0px) - 70px - var(--khv-mobile-studio-slot));\n    }\n}\n\n/* Keep the native first row at scroll position zero while its catalogue is building. */\n.khv-hero.khv-hero--before-rows,\nbody.khv-hero-home .khv-hero.khv-hero--before-rows {\n    position: absolute !important;\n    top: 0;\n    left: 0;\n    right: 0;\n}\n\n@media (prefers-reduced-motion: reduce) {\n    .khv-hero__image--fade,\n    .khv-hero__copy--fade,\n    .khv-hero__copy--outgoing {\n        animation: none;\n    }\n\n    .khv-hero__copy--outgoing {\n        visibility: hidden;\n    }\n}\n\n.khv-hero .khv-hero__controls--extended {\n    box-sizing: border-box;\n    max-width: 55%;\n}\n\n.khv-hero__controls--extended .khv-hero__position {\n    min-width: 0;\n    overflow-x: auto;\n    overflow-y: hidden;\n    scrollbar-width: none;\n}\n\n.khv-hero__controls--extended .khv-hero__position::-webkit-scrollbar {\n    display: none;\n}\n\n.khv-hero__controls--extended .khv-hero__dot,\n.khv-hero__controls--extended .khv-hero__pause {\n    flex-shrink: 0;\n}\n\n@media (max-width: 640px) {\n    .khv-hero .khv-hero__controls--extended { max-width: 100%; }\n}\n\n/* The widget can load the native stylesheet after Vision. */\nbody.khv-tizen-4 .wrap__content.khv-hero-wrap,\nbody.khv-tizen-4 .khv-hero-scroll \u003E .scroll__content {\n    padding-top: 0;\n}\n\nbody.khv-tizen-4.khv-hero-home .khv-hero .kinohab-home-slide-fill {\n    top: 0;\n    right: auto;\n    bottom: 0;\n    left: 0;\n}\n\nbody.khv-tizen-4.khv-hero-home .khv-hero .khv-button.focus {\n    outline: none;\n    box-shadow: 0 0 0 2px #fff !important;\n}\n\nbody.khv-tizen-4.khv-hero-home .khv-hero .khv-hero__dot.focus {\n    box-shadow: none !important;\n}\n",
"studios":".khv-studios {\n    --khv-studio-tile-height: 7.55vw;\n    display: grid;\n    grid-template-columns: 44px minmax(0, 1fr) 44px;\n    align-items: stretch;\n    gap: 8px;\n    box-sizing: border-box;\n    position: relative;\n    z-index: 2;\n    padding: 8px;\n    margin: 0 6.51vw 6px;\n    border: 1px solid rgba(255, 255, 255, .1);\n    border-radius: 16px;\n    background: rgba(255, 255, 255, .04);\n}\n\n.khv-hero \u002B .khv-studios {\n    margin-top: 0;\n}\n\n.khv-studios__track {\n    display: flex;\n    min-width: 0;\n    gap: 8px;\n    overflow-x: auto;\n    overflow-y: hidden;\n    overflow-anchor: none;\n    -webkit-overflow-scrolling: touch;\n    scrollbar-width: none;\n}\n\n.khv-studios__track::-webkit-scrollbar {\n    display: none;\n}\n\n.khv-studios .khv-studios__tile {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    flex: 0 0 calc((100% - 40px) / 6);\n    min-width: 0;\n    height: 105px;\n    padding: 0;\n    border: 0;\n    border-radius: 12px;\n    background: rgba(255, 255, 255, .05);\n    color: #fff;\n    font-weight: 600;\n    text-align: center;\n}\n\n@supports (height: clamp(1px, 2px, 3px)) {\n    .khv-studios .khv-studios__tile {\n        height: clamp(72px, var(--khv-studio-tile-height), 140px);\n    }\n}\n\n.khv-studios .khv-studios__tile.focus,\n.khv-studios .khv-studios__tile:hover {\n    background: rgba(255, 255, 255, .13);\n    outline: 2px solid rgba(255, 255, 255, .7);\n    outline-offset: -2px;\n}\n\n.khv-studios__logo {\n    display: block;\n    width: calc(68% * var(--khv-logo-scale, 1));\n    height: 46%;\n    object-fit: contain;\n    filter: brightness(0) invert(1);\n}\n\n.khv-studios__logo[hidden],\n.khv-studio-heading__logo[hidden],\n.khv-studio--logo \u003E .khv-studios__name {\n    display: none;\n}\n\n.khv-studios .khv-studios__arrow {\n    width: 44px;\n    min-width: 0;\n    padding: 0;\n    border: 0;\n    border-radius: 12px;\n    background: transparent;\n    color: rgba(255, 255, 255, .8);\n    font-size: 1.2em;\n}\n\n.khv-studios .khv-studios__arrow:hover:not(:disabled) {\n    background: rgba(255, 255, 255, .1);\n}\n\n.khv-studios .khv-studios__arrow:disabled {\n    color: rgba(255, 255, 255, .26);\n}\n\n@media (max-width: 1199px) {\n    .khv-studios .khv-studios__tile {\n        flex-basis: calc((100% - 32px) / 5);\n    }\n}\n\n@media (max-width: 899px) {\n    .khv-studios .khv-studios__tile {\n        flex-basis: calc((100% - 24px) / 4);\n    }\n}\n\n@media (max-width: 640px) {\n    .khv-studios {\n        display: block;\n        margin: 0 16px 6px;\n        padding: 6px;\n        border-radius: 12px;\n    }\n\n    .khv-studios .khv-studios__arrow {\n        display: none;\n    }\n\n    .khv-studios .khv-studios__tile {\n        flex-basis: 106px;\n        height: 68px;\n        padding-inline: 12px;\n        border-radius: 8px;\n    }\n}\n\n.khv-studio-page {\n    /* Match the horizontal padding of Lampa\u0027s catalogue rows. */\n    --khv-studio-gutter: 1.5em;\n    background: #0a0a0a;\n    color: #fff;\n}\n\n.khv-studio-page \u003E .scroll {\n    -webkit-mask-image: none;\n    mask-image: none;\n}\n\n.khv-studio-page \u003E .scroll \u003E .scroll__content {\n    padding-top: 0;\n}\n\n.khv-studio-heading {\n    position: relative;\n    z-index: 2;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    flex-wrap: wrap;\n    gap: 16px;\n    padding: 28px var(--khv-studio-gutter) 32px;\n}\n\n.khv-studio-brand,\n.khv-studio-filters {\n    display: flex;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 12px;\n    min-width: 0;\n}\n\n.khv-studio-brand {\n    gap: 24px;\n}\n\n.khv-studio-heading__logo {\n    display: block;\n    width: 9em;\n    height: 3em;\n    object-fit: contain;\n    object-position: left;\n    filter: brightness(0) invert(1);\n}\n\n.khv-studio-tabs {\n    display: inline-flex;\n    gap: 3px;\n    padding: 3px;\n    border: 1px solid rgba(255, 255, 255, .1);\n    border-radius: 999px;\n    background: rgba(255, 255, 255, .05);\n}\n\n.khv-studio-heading .khv-studio-control {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    gap: .45em;\n    min-height: 2.5em;\n    padding: 0 .8em;\n    white-space: nowrap;\n    border: 1px solid rgba(255, 255, 255, .1);\n    border-radius: 999px;\n    background: rgba(255, 255, 255, .05);\n    color: #fff;\n    font-size: .87em;\n}\n\n.khv-studio-tabs .khv-studio-control {\n    border: 0;\n    background: transparent;\n}\n\n.khv-studio-heading .khv-studio-control:hover,\n.khv-studio-heading .khv-studio-control.focus {\n    outline: 2px solid rgba(255, 255, 255, .8);\n    outline-offset: 1px;\n}\n\n.khv-studio-tabs [aria-pressed=\u0022true\u0022] {\n    background: #fff;\n    color: #111;\n}\n\n.khv-studio-tabs .khv-studio-control:hover,\n.khv-studio-tabs .khv-studio-control.focus,\n.khv-studio-tabs .khv-studio-control:focus-visible {\n    outline: none !important;\n    box-shadow: inset 0 0 0 2px rgba(255, 255, 255, .8);\n}\n\n.khv-studio-tabs .khv-studio-control[aria-pressed=\u0022true\u0022]:focus-visible,\n.khv-studio-tabs .khv-studio-control[aria-pressed=\u0022true\u0022].focus {\n    box-shadow: inset 0 0 0 2px #373b41;\n}\n\n.khv-studio-picker::after {\n    content: \u0022\u0022;\n    width: .4em;\n    height: .4em;\n    margin: -.2em 0 0 .3em;\n    border: solid currentColor;\n    border-width: 0 1px 1px 0;\n    transform: rotate(45deg);\n}\n\n.khv-studio-dice {\n    font-size: 1.25em;\n    line-height: 1;\n}\n\n.khv-studio-random[aria-busy=\u0022true\u0022] {\n    opacity: .6;\n}\n\n.khv-studio-region {\n    flex: 0 0 100%;\n    font-size: .8em;\n    opacity: .7;\n}\n\n.khv-studio-page .khv-studio-grid {\n    display: grid;\n    grid-template-columns: repeat(7, minmax(0, 1fr));\n    gap: 24px 16px;\n    margin: 0;\n    padding: 0 var(--khv-studio-gutter) 3em;\n}\n\n.khv-studio-page .khv-studio-grid \u003E .card {\n    width: 100%;\n    min-width: 0;\n    margin: 0;\n    padding: 0;\n}\n\n.khv-studio-page .khv-studio-grid \u003E :not(.card) {\n    grid-column: 1 / -1;\n}\n\n.khv-studio-page .khv-studio-grid .card__view {\n    height: auto;\n    min-height: 0;\n    padding-bottom: 150%;\n    margin: 0;\n}\n\n.khv-studio-page .khv-studio-grid .card__img {\n    object-fit: cover;\n}\n\n.khv-studio-page .khv-studio-grid .card__title,\n.khv-studio-page .khv-studio-grid .card__age {\n    display: none;\n}\n\n@media (max-width: 1279px) {\n    .khv-studio-page .khv-studio-grid {\n        grid-template-columns: repeat(6, minmax(0, 1fr));\n    }\n}\n\n@media (max-width: 1023px) {\n    .khv-studio-page .khv-studio-grid {\n        grid-template-columns: repeat(5, minmax(0, 1fr));\n    }\n}\n\n@media (max-width: 639px) {\n    .khv-studio-page {\n        --khv-studio-gutter: 16px;\n    }\n\n    .khv-studio-heading {\n        padding-top: 18px;\n        padding-bottom: 24px;\n    }\n\n    .khv-studio-heading .khv-studio-control {\n        min-height: 44px;\n    }\n\n    .khv-studio-filters {\n        gap: 8px;\n    }\n\n    .khv-studio-page .khv-studio-grid {\n        grid-template-columns: repeat(3, minmax(0, 1fr));\n        gap: 16px 8px;\n    }\n}\n\n/* Tizen 4.0 predates CSS Grid and flex gaps. Keep the same columns with flexbox. */\nbody.khv-tizen-4 .khv-studios {\n    display: flex;\n    gap: 0;\n}\n\nbody.khv-tizen-4 .khv-studios__track {\n    flex: 1 1 0;\n    gap: 0;\n    margin: 0 8px;\n}\n\nbody.khv-tizen-4 .khv-studios .khv-studios__arrow {\n    flex: 0 0 44px;\n}\n\nbody.khv-tizen-4 .khv-studios__tile \u002B .khv-studios__tile {\n    margin-left: 8px;\n}\n\nbody.khv-tizen-4 .khv-studio-heading,\nbody.khv-tizen-4 .khv-studio-brand,\nbody.khv-tizen-4 .khv-studio-filters,\nbody.khv-tizen-4 .khv-studio-tabs {\n    gap: 0;\n}\n\nbody.khv-tizen-4 .khv-studio-brand__name {\n    margin-right: 24px;\n}\n\nbody.khv-tizen-4 .khv-studio-filters \u003E .khv-studio-control {\n    margin-left: 12px;\n}\n\nbody.khv-tizen-4 .khv-studio-tabs \u003E .khv-studio-control \u002B .khv-studio-control {\n    margin-left: 3px;\n}\n\nbody.khv-tizen-4 .khv-studio-heading .khv-studio-control.focus {\n    outline: none;\n    box-shadow: 0 0 0 2px rgba(255, 255, 255, .8);\n}\n\nbody.khv-tizen-4 .khv-studio-tabs .khv-studio-control[aria-pressed=\u0022true\u0022].focus {\n    box-shadow: inset 0 0 0 2px #373b41;\n}\n\nbody.khv-tizen-4 .khv-studio-page .khv-studio-grid {\n    --khv-studio-columns: 7;\n    display: flex;\n    flex-wrap: wrap;\n    gap: 0;\n    padding-left: calc(var(--khv-studio-gutter) - 8px);\n    padding-right: calc(var(--khv-studio-gutter) - 8px);\n}\n\nbody.khv-tizen-4 .khv-studio-page .khv-studio-grid \u003E .card {\n    box-sizing: border-box;\n    flex: 0 0 calc(100% / var(--khv-studio-columns));\n    width: calc(100% / var(--khv-studio-columns));\n    margin-bottom: 24px;\n    padding: 0 8px;\n}\n\nbody.khv-tizen-4 .khv-studio-grid \u003E :not(.card) {\n    flex: 0 0 100%;\n}\n\n@media (max-width: 1279px) {\n    body.khv-tizen-4 .khv-studio-page .khv-studio-grid { --khv-studio-columns: 6; }\n}\n\n@media (max-width: 1023px) {\n    body.khv-tizen-4 .khv-studio-page .khv-studio-grid { --khv-studio-columns: 5; }\n}\n",
"movie":"[data-khv-movie] .full-start-new {\n    position: relative;\n}\n\n[data-khv-movie] .full-start-new__body {\n    position: relative;\n    z-index: 1;\n}\n\n[data-khv-movie] .full-start-new__title {\n    line-height: 1.08;\n    overflow-wrap: break-word;\n}\n\n[data-khv-movie] .full-descr__text {\n    font-size: calc(1.3em * var(--khv-description-scale, 1));\n}\n\n[data-khv-movie] .full-start-new__reactions.khv-reactions-empty {\n    display: none;\n}\n\n[data-khv-movie] .full-start-new__buttons,\n[data-khv-movie] .full-start-new__rate-line {\n    flex-wrap: wrap;\n}\n\n[data-khv-movie] .full-start-new__buttons .full-start__button {\n    border-radius: .7em;\n}\n\n[data-khv-movie] .full-start-new__buttons .button--play:not(.focus):not(.hide) {\n    box-shadow: inset 0 0 0 1px rgba(183, 244, 230, .6);\n}\n\n[data-khv-movie].khv-monochrome .kinohab-movie-hero__art img,\n[data-khv-movie].khv-monochrome .full-start-new__title img {\n    -webkit-filter: saturate(var(--khv-art-saturation));\n    filter: saturate(var(--khv-art-saturation));\n    transition: filter var(--khv-art-color-duration) ease;\n}\n\n[data-khv-movie].khv-monochrome .full-start-new__poster img {\n    -webkit-filter: saturate(var(--khv-art-saturation));\n    filter: saturate(var(--khv-art-saturation));\n}\n\n[data-khv-movie].khv-monochrome .kinohab-movie-hero .kinohab-movie-hero__logo {\n    -webkit-filter: saturate(var(--khv-art-saturation)) drop-shadow(0 3px 14px rgba(0, 0, 0, .35));\n    filter: saturate(var(--khv-art-saturation)) drop-shadow(0 3px 14px rgba(0, 0, 0, .35));\n    transition: filter var(--khv-art-color-duration) ease;\n}\n\n@media (hover: hover) {\n    [data-khv-movie].khv-monochrome .full-start-new:hover {\n        --khv-art-saturation: 1;\n    }\n}\n\n[data-khv-movie=\u0022feature\u0022] .khv-movie--mobile {\n    padding: 0 16px 16px;\n}\n\n.khv-fluid-movie-scroll {\n    -webkit-mask-image: none;\n    mask-image: none;\n}\n\n.khv-fluid-movie-scroll \u003E .scroll__content {\n    padding-top: 8px;\n}\n\n[data-khv-movie=\u0022feature\u0022] .khv-movie--mobile .full-start-new__body {\n    display: flex;\n    align-items: flex-start;\n    min-width: 0;\n    transform: none;\n}\n\n[data-khv-movie=\u0022feature\u0022] .khv-movie--mobile .full-start-new__left {\n    width: 29%;\n    max-width: 8em;\n    margin: 0 12px 0 0;\n}\n\n[data-khv-movie=\u0022feature\u0022] .khv-movie--mobile .full-start-new__right {\n    width: auto;\n    max-width: 100%;\n    min-width: 0;\n    flex: 1;\n    margin: 0;\n    padding: 0;\n    overflow: visible;\n    background: transparent;\n}\n\n[data-khv-movie=\u0022feature\u0022] .khv-movie--mobile .full-start-new__buttons {\n    overflow: visible;\n}\n\n[data-khv-movie=\u0022feature\u0022] .khv-movie--mobile .full-start__button {\n    min-height: 44px;\n}\n\nbody:not(.platform--browser):not(.platform--electron):not(.platform--nw)\n    [data-khv-movie=\u0022feature\u0022] .khv-movie--mobile .lampac--button:not(.focus):not(.hide) {\n    background: #fff;\n    color: #292929;\n}\n\nbody:not(.platform--browser):not(.platform--electron):not(.platform--nw)\n    [data-khv-movie=\u0022feature\u0022] .khv-movie--mobile .lampac--button \u003E span {\n    display: inline;\n}\n\n[data-khv-movie=\u0022feature\u0022] .full-start__background {\n    display: none;\n}\n\n@media (max-width: 480px) {\n    [data-khv-movie=\u0022feature\u0022] .full-start-new__left {\n        width: 45%;\n        max-width: 9em;\n        margin: 0 0 .85em;\n    }\n\n    [data-khv-movie] .full-start-new__right {\n        min-width: 0;\n        margin: 0;\n    }\n}\n\n/* Apple TV movie presentation */\nbody.khv-apple-movie.kinohab-movie-page .activity.activity--active,body.khv-apple-movie.kinohab-movie-page .activity.layer--width.activity--active{background:#1d1f20!important;background-image:none!important;}\nbody.khv-apple-movie.kinohab-movie-page .full-start__background{display:none!important;}\nbody.khv-apple-movie .kinohab-movie-hero{position:relative!important;display:flex!important;isolation:isolate;min-height:100vh;box-sizing:border-box;margin-top:-3.5em!important;padding:calc(3.5em \u002B 5vh) 6.5vw 8vh!important;--kinohab-movie-shade-left:.72;--kinohab-movie-shade-middle:.3;}\nbody.khv-apple-movie .kinohab-movie-hero .kinohab-movie-hero__art{position:absolute;top:0;right:0;bottom:0;left:0;z-index:-1;overflow:hidden;background:#101419;pointer-events:none;}\nbody.khv-apple-movie .kinohab-movie-hero .kinohab-movie-hero__art img{width:100%;height:100%;object-fit:cover;object-position:center 30%;opacity:0;}\nbody.khv-apple-movie .kinohab-movie-hero--art .kinohab-movie-hero__art img{opacity:1;}\nbody.khv-apple-movie .kinohab-movie-hero .kinohab-movie-hero__art::after{content:\u0022\u0022;position:absolute;top:0;right:0;bottom:0;left:0;background:linear-gradient(90deg,rgba(8,12,17,var(--kinohab-movie-shade-left)),rgba(8,12,17,var(--kinohab-movie-shade-middle)) 45%,rgba(8,12,17,.08) 80%),linear-gradient(0deg,#1d1f20 0%,rgba(16,20,25,.75) 12%,transparent 65%);}\nbody.khv-apple-movie .kinohab-movie-hero .full-start-new__body{position:relative;display:block!important;flex:0 0 60%;width:60%;min-width:0;align-self:flex-start;transform:none!important;}\nbody.khv-apple-movie .kinohab-movie-hero .full-start-new__left{display:none!important;}\nbody.khv-apple-movie .kinohab-movie-hero .full-start-new__right{position:relative!important;display:flex;flex-direction:column;width:100%;max-width:52em;margin:0!important;padding:0!important;overflow:visible!important;background:none!important;}\nbody.khv-apple-movie .kinohab-movie-hero .full-start-new__title,body.khv-apple-movie .kinohab-movie-hero .kinohab-movie-hero__logo{order:0;}\nbody.khv-apple-movie .kinohab-movie-hero .full-start-new__head{order:2;}\nbody.khv-apple-movie .kinohab-movie-hero .full-start-new__tagline{order:1;}\nbody.khv-apple-movie .kinohab-movie-hero .full-start-new__rate-line{order:3;}\nbody.khv-apple-movie .kinohab-movie-hero .full-start-new__details{order:4;}\nbody.khv-apple-movie .kinohab-movie-hero .kinohab-movie-hero__overview{order:5;}\nbody.khv-apple-movie .kinohab-movie-hero .full-start-new__buttons{order:6;}\nbody.khv-apple-movie .kinohab-movie-hero .full-start-new__reactions{order:7;}\nbody.khv-apple-movie .kinohab-movie-hero .full-start-new__head,body.khv-apple-movie .kinohab-movie-hero .full-start-new__tagline,body.khv-apple-movie .kinohab-movie-hero .full-start-new__rate-line,body.khv-apple-movie .kinohab-movie-hero .full-start-new__details{display:none!important;}\nbody.khv-apple-movie .kinohab-movie-hero .kinohab-movie-hero__meta{order:2;display:flex;flex-wrap:wrap;align-items:center;margin:.2em 0 1em;font-size:.86em;line-height:1.45;font-weight:500;color:#f1f3f6;}\nbody.khv-apple-movie .kinohab-movie-hero .kinohab-movie-hero__meta span \u002B span::before{content:\u0022\u00B7\u0022;display:inline-block;margin:0 .7em;opacity:.55;}\nbody.khv-apple-movie .kinohab-movie-hero .full-start-new__title{font-size:3.4em!important;font-weight:650!important;line-height:1.08!important;letter-spacing:-.025em;max-width:100%;margin:0 0 .38em!important;display:block!important;overflow:visible!important;overflow-wrap:break-word;text-shadow:0 .07em .4em rgba(0,0,0,.4);}\nbody.khv-apple-movie .kinohab-movie-hero .full-start-new__title img{display:block;max-width:min(100%,36vw);max-height:19vh;object-fit:contain;}\nbody.khv-apple-movie .kinohab-movie-hero--logo .full-start-new__title{display:none!important;}\nbody.khv-apple-movie .kinohab-movie-hero .kinohab-movie-hero__logo{display:block;align-self:flex-start;max-width:min(100%,36vw);width:auto;height:auto;max-height:19vh;object-fit:contain;object-position:left center;margin:0 0 .9em;filter:drop-shadow(0 3px 14px rgba(0,0,0,.35));}\nbody.khv-apple-movie .kinohab-movie-hero .full-start-new__head{font-size:1em!important;color:#e4e7ed!important;letter-spacing:.04em;margin-bottom:1em;}\nbody.khv-apple-movie .kinohab-movie-hero .full-start-new__tagline{font-size:1.15em!important;line-height:1.4!important;opacity:.75;margin:.5em 0 1em!important;}\nbody.khv-apple-movie .kinohab-movie-hero .full-start-new__rate-line{margin:1em 0!important;flex-wrap:wrap;}\nbody.khv-apple-movie .kinohab-movie-hero .full-start__rate{font-size:1em!important;border-radius:.65em;background:rgba(16,22,29,.48);padding:.45em .7em;}\nbody.khv-apple-movie .kinohab-movie-hero .full-start-new__details{font-size:1em!important;line-height:1.5!important;color:#e3e6ec!important;margin:0 0 1.2em!important;}\nbody.khv-apple-movie .kinohab-movie-hero .full-start-new__details \u003E *{margin:.15em .55em .15em 0!important;}\nbody.khv-apple-movie .kinohab-movie-hero .kinohab-movie-hero__overview{font-size:calc(.82em * var(--khv-description-scale,1));line-height:1.6;font-weight:600;color:#f3f5f7;max-width:42em;margin:0 0 .35em;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:6;overflow:hidden;text-shadow:0 2px 8px rgba(0,0,0,.75);}\nbody.khv-apple-movie .kinohab-movie-hero .full-start-new__buttons{display:flex!important;align-items:center;flex-wrap:wrap;overflow:visible!important;padding:.25em 0!important;margin:0 -.4em!important;}\nbody.khv-apple-movie .kinohab-movie-hero .full-start-new__buttons .full-start__button{position:relative;font-size:1em!important;min-width:3.5em;height:3.1em!important;justify-content:center;border-radius:1.1em!important;margin:.35em!important;padding:.6em .9em!important;background:rgba(28,36,44,.86)!important;color:#f5f7fa!important;border:1px solid rgba(255,255,255,.17);box-shadow:inset 0 1px 0 rgba(255,255,255,.09),0 .35em 1em rgba(0,0,0,.16);transition:transform .18s ease,background-color .18s ease,box-shadow .18s ease!important;}\nbody.khv-apple-movie .kinohab-movie-hero .full-start-new__buttons .full-start__button svg{width:1.5em!important;height:1.5em!important;}\nbody.khv-apple-movie .kinohab-movie-hero:not(.khv-title-scene) .kinohab-movie-hero__facts{position:relative;flex:0 0 32%;width:32%;align-self:flex-end;margin-left:8%;}\nbody.khv-apple-movie .kinohab-movie-hero .full-start-new__buttons .full-start__button.focus,body.khv-apple-movie .kinohab-movie-hero .full-start-new__buttons .full-start__button.hover{background:#f5f6f8!important;color:#101720!important;border-color:rgba(255,255,255,.9)!important;transform:scale(1.045)!important;box-shadow:0 0 0 .12em rgba(255,255,255,.35),0 .4em 1.2em rgba(0,0,0,.3)!important;}\n@supports ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){body.khv-apple-movie .kinohab-movie-hero .full-start-new__buttons .full-start__button{backdrop-filter:blur(18px) saturate(125%);-webkit-backdrop-filter:blur(18px) saturate(125%);}\n}\nbody.khv-apple-movie[data-khv-perf=\u0022low\u0022] .kinohab-movie-hero .full-start-new__buttons .full-start__button{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;background-color:#29313a!important;}\nbody.khv-apple-movie[data-khv-perf=\u0022low\u0022] .kinohab-movie-hero .full-start-new__buttons .full-start__button.focus,body.khv-apple-movie[data-khv-perf=\u0022low\u0022] .kinohab-movie-hero .full-start-new__buttons .full-start__button.hover{background:#f5f6f8!important;transform:none!important;transition:none!important;}\nbody.khv-apple-movie[data-khv-perf=\u0022ultra\u0022] .kinohab-movie-hero .full-start-new__buttons .full-start__button{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;background-color:#29313a!important;}\nbody.khv-apple-movie[data-khv-perf=\u0022ultra\u0022] .kinohab-movie-hero .full-start-new__buttons .full-start__button.focus,body.khv-apple-movie[data-khv-perf=\u0022ultra\u0022] .kinohab-movie-hero .full-start-new__buttons .full-start__button.hover{background:#f5f6f8!important;transform:none!important;transition:none!important;}\n@media(prefers-reduced-motion:reduce){body.khv-apple-movie .kinohab-movie-hero .full-start-new__buttons .full-start__button,body.khv-apple-movie .kinohab-movie-hero .full-start-new__buttons .full-start__button.focus,body.khv-apple-movie .kinohab-movie-hero .full-start-new__buttons .full-start__button.hover{transform:none!important;transition:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;}\n}\nbody.khv-apple-movie .kinohab-movie-hero[data-kinohab-movie-align=\u0022center\u0022] .full-start-new__body{align-self:center!important;}\nbody.khv-apple-movie .kinohab-movie-hero[data-kinohab-movie-align=\u0022bottom\u0022] .full-start-new__body{align-self:flex-end!important;}\nbody.khv-apple-movie .kinohab-movie-hero[data-kinohab-movie-height=\u0022compact\u0022]{min-height:85vh;}\nbody.khv-apple-movie .kinohab-movie-hero[data-kinohab-movie-height=\u0022tall\u0022]{min-height:110vh;}\nbody.khv-apple-movie .kinohab-movie-hero[data-kinohab-movie-logo=\u0022sm\u0022] .kinohab-movie-hero__logo,body.khv-apple-movie .kinohab-movie-hero[data-kinohab-movie-logo=\u0022sm\u0022] .full-start-new__title img{max-width:min(100%,26vw);max-height:13vh;}\nbody.khv-apple-movie .kinohab-movie-hero[data-kinohab-movie-logo=\u0022lg\u0022] .kinohab-movie-hero__logo,body.khv-apple-movie .kinohab-movie-hero[data-kinohab-movie-logo=\u0022lg\u0022] .full-start-new__title img{max-width:min(100%,44vw);max-height:23vh;}\nbody.khv-apple-movie .kinohab-movie-hero[data-kinohab-movie-shade=\u0022soft\u0022]{--kinohab-movie-shade-left:.42;--kinohab-movie-shade-middle:.12;}\nbody.khv-apple-movie .kinohab-movie-hero[data-kinohab-movie-shade=\u0022strong\u0022]{--kinohab-movie-shade-left:.9;--kinohab-movie-shade-middle:.6;}\nbody.khv-apple-movie.kinohab-movie-page .kinohab-movie-scroll{width:100%;min-width:0;mask-image:none!important;-webkit-mask-image:none!important;}\nbody.khv-apple-movie.kinohab-movie-page .kinohab-movie-scroll\u003E.scroll__body{width:100%;min-width:0;}\nbody.khv-apple-movie.kinohab-movie-page .kinohab-movie-content{padding-top:0!important;}\n\n.khv-movie-wrap {\n    padding-top: 0;\n}\n\nbody.khv-tizen-4 .wrap__content.khv-movie-wrap {\n    padding-top: 0;\n}\n\nbody.khv-apple-movie .activity--active \u003E .activity__body {\n    transform: none !important;\n}\n\nbody.khv-apple-movie .kinohab-movie-scroll {\n    height: 100vh !important;\n}\n\nbody.khv-apple-movie .kinohab-movie-scroll \u003E .scroll__content {\n    padding-top: 0;\n}\n\nbody.khv-apple-movie .kinohab-movie-hero {\n    margin-top: 0 !important;\n}\n\nbody.khv-apple-movie .kinohab-movie-hero.khv-movie--no-backdrop {\n    min-height: 0;\n    align-items: flex-start;\n    padding-top: calc(4.5em \u002B 3vh) !important;\n    padding-bottom: clamp(24px, 4vh, 56px) !important;\n}\n\nbody.khv-apple-movie .kinohab-movie-hero.khv-movie--no-backdrop .full-start-new__body,\nbody.khv-apple-movie .kinohab-movie-hero.khv-movie--no-backdrop .kinohab-movie-hero__facts {\n    align-self: flex-start !important;\n}\n\nbody.khv-apple-movie .kinohab-movie-hero .full-start-new__buttons .lampac--button.focus,\nbody.khv-apple-movie:not(.platform--browser):not(.platform--electron):not(.platform--nw)\n    .kinohab-movie-hero .full-start-new__buttons .lampac--button {\n    padding-left: 1.15em !important;\n    padding-right: 1.15em !important;\n    background: #f5f6f8 !important;\n    color: #101720 !important;\n}\n\nbody.khv-apple-movie .kinohab-movie-hero .full-start-new__buttons .lampac--button.focus \u003E span,\nbody.khv-apple-movie:not(.platform--browser):not(.platform--electron):not(.platform--nw)\n    .kinohab-movie-hero .full-start-new__buttons .lampac--button \u003E span {\n    display: inline !important;\n    margin-left: .45em;\n}\n\n@media (max-width: 1100px) {\n    body.khv-apple-movie .kinohab-movie-hero {\n        padding: calc(4em \u002B 3vh) 5.5vw 6vh !important;\n    }\n\n    body.khv-apple-movie .kinohab-movie-hero .kinohab-movie-hero__overview {\n        font-size: calc(.94em * var(--khv-description-scale, 1));\n        -webkit-line-clamp: 4;\n    }\n\n    body.khv-apple-movie .kinohab-movie-hero .full-start-new__buttons .full-start__button {\n        margin: .23em !important;\n    }\n}\n\nbody.khv-apple-movie .kinohab-movie-hero.khv-title-scene {\n    min-height: var(--khv-title-viewport-height, 100vh);\n    padding: var(--khv-title-top) var(--khv-title-gutter) var(--khv-title-actions-inset) !important;\n}\n\nbody.khv-apple-movie .kinohab-movie-hero.khv-title-scene .full-start-new__body {\n    align-self: flex-start !important;\n}\n\nbody.khv-apple-movie .kinohab-movie-hero.khv-title-scene .full-start-new__title {\n    display: none !important;\n}\n\n.khv-title-scene .khv-movie__title-addons {\n    position: absolute;\n    z-index: 2;\n    bottom: calc(100% \u002B .65em);\n    left: 0;\n    box-sizing: border-box;\n    max-width: 100%;\n    max-width: min(100%, 34em);\n    max-height: calc(var(--khv-title-top) - 5.5em);\n    padding: .55em .85em;\n    overflow: auto;\n    border: 1px solid rgba(255, 255, 255, .16);\n    border-radius: .85em;\n    background: rgba(18, 20, 28, .84);\n    color: #f3f5f7;\n    font-size: .86em;\n    line-height: 1.4;\n    overflow-wrap: break-word;\n}\n\n.khv-title-scene .khv-movie__title-addons \u003E .original_title {\n    margin: 0 !important;\n    text-align: left !important;\n}\n\n.khv-movie__title-addons \u003E * \u002B * {\n    padding-top: .3em;\n}\n\nbody.khv-apple-movie .kinohab-movie-hero.khv-title-scene .kinohab-movie-hero__art {\n    bottom: auto;\n    background: #1d1f20;\n}\n\nbody.khv-apple-movie .kinohab-movie-hero.khv-title-scene .kinohab-movie-hero__art img {\n    object-position: var(--khv-title-crop);\n}\n\nbody.khv-apple-movie .kinohab-movie-hero.khv-title-scene .kinohab-movie-hero__art::after {\n    background: var(--khv-title-shade);\n}\n\nbody.khv-apple-movie .kinohab-movie-hero.khv-title-scene .khv-title-scene__logo {\n    align-self: auto;\n    max-width: var(--khv-title-logo-width);\n    max-height: var(--khv-title-logo-height);\n    margin: 0;\n    object-position: left bottom;\n}\n\nbody.khv-apple-movie .kinohab-movie-hero.khv-title-scene .khv-title-scene__overview {\n    max-width: none;\n    margin: 0;\n    font-size: calc(1em * var(--khv-description-scale, 1));\n    font-weight: 500;\n    line-height: 1.5;\n    -webkit-line-clamp: var(--khv-title-description-lines);\n}\n\nbody.khv-apple-movie .kinohab-movie-hero.khv-title-scene .full-start-new__buttons {\n    min-height: var(--khv-title-actions-height);\n    margin: var(--khv-title-actions-gap) 0 0 !important;\n    padding: 0 !important;\n}\n\nbody.khv-apple-movie .kinohab-movie-hero.khv-title-scene .full-start-new__buttons .full-start__button {\n    height: var(--khv-title-actions-height) !important;\n    margin: 0 .65em 0 0 !important;\n}\n\n@media (max-width: 959px) and (orientation: portrait) {\n    body.khv-apple-movie .kinohab-movie-hero.khv-title-scene {\n        display: block !important;\n    }\n\n    body.khv-apple-movie .kinohab-movie-hero.khv-title-scene .full-start-new__body {\n        width: 100%;\n    }\n\n    body.khv-apple-movie .kinohab-movie-hero.khv-title-scene .full-start-new__right {\n        max-width: none;\n    }\n\n    body.khv-apple-movie .kinohab-movie-hero.khv-title-scene .full-start-new__buttons .full-start__button {\n        min-height: 44px;\n    }\n\n    body.khv-apple-movie .kinohab-movie-hero.khv-title-scene .kinohab-movie-hero__facts,\n    [data-khv-movie] .khv-title-movie-scroll .full-descr__text {\n        display: none;\n    }\n}\n\n@media (max-width: 380px) and (orientation: portrait) {\n    body.khv-apple-movie .kinohab-movie-hero.khv-title-scene .full-start-new__buttons .full-start__button {\n        box-sizing: border-box;\n        min-width: 44px;\n        margin-right: 4px !important;\n        padding-inline: 6px !important;\n    }\n\n    body.khv-apple-movie .kinohab-movie-hero.khv-title-scene .full-start-new__buttons .lampac--button \u003E span {\n        position: absolute;\n        width: 1px;\n        height: 1px;\n        overflow: hidden;\n        clip: rect(0, 0, 0, 0);\n    }\n}\n",
"online":"[data-khv-online] {\n    --khv-online-gutter: 7.5vw;\n}\n\n[data-khv-online].khv-monochrome .khv-online__cover-art,\n[data-khv-online].khv-monochrome .khv-online__portrait,\n[data-khv-online].khv-monochrome .khv-online__wordmark,\n[data-khv-online].khv-monochrome .uakino-online__hero-bg,\n[data-khv-online].khv-monochrome .uakino-online__poster,\n[data-khv-online].khv-monochrome .uakino-online__thumb {\n    -webkit-filter: saturate(var(--khv-art-saturation));\n    filter: saturate(var(--khv-art-saturation));\n    transition: filter var(--khv-art-color-duration) ease;\n}\n\n[data-khv-online].khv-monochrome .online-prestige__img \u003E img {\n    -webkit-filter: saturate(var(--khv-art-saturation));\n    filter: saturate(var(--khv-art-saturation));\n    transition: opacity .3s, filter var(--khv-art-color-duration) ease;\n}\n\n[data-khv-online].khv-monochrome .khv-title-scene .khv-title-scene__logo {\n    -webkit-filter: saturate(var(--khv-art-saturation)) drop-shadow(0 3px 14px rgba(0, 0, 0, .35));\n    filter: saturate(var(--khv-art-saturation)) drop-shadow(0 3px 14px rgba(0, 0, 0, .35));\n    transition: filter var(--khv-art-color-duration) ease;\n}\n\n[data-khv-online].khv-monochrome .uakino-online__thumb--fallback {\n    -webkit-filter: saturate(var(--khv-art-saturation)) brightness(var(--khv-thumb-brightness, .55));\n    filter: saturate(var(--khv-art-saturation)) brightness(var(--khv-thumb-brightness, .55));\n}\n\n[data-khv-online].khv-monochrome .uakino-online__item.focus .uakino-online__thumb--fallback {\n    --khv-thumb-brightness: .75;\n}\n\n@media (hover: hover) {\n    [data-khv-online].khv-monochrome .khv-online__scene:hover,\n    [data-khv-online].khv-monochrome .online-prestige--full:hover,\n    [data-khv-online].khv-monochrome .uakino-online__head:hover,\n    [data-khv-online].khv-monochrome .uakino-online__item:hover {\n        --khv-art-saturation: 1;\n    }\n}\n\n[data-khv-online].khv-online--with-cover .explorer__left,\n[data-khv-online].khv-online--with-cover .online-prestige-watched,\n[data-khv-online].khv-online--with-cover .torrent-list \u003E .online-empty \u003E .broadcast__scan {\n    display: none;\n}\n\n[data-khv-online].khv-online--with-cover .explorer__files {\n    width: 100%;\n}\n\n[data-khv-online].khv-online--with-cover .explorer__files-body \u003E .scroll {\n    -webkit-mask-image: none;\n    mask-image: none;\n}\n\nbody.khv-tizen-4 [data-khv-online-scene=\u0022full\u0022].khv-online--with-cover .explorer__files-body \u003E .khv-online--scrolled {\n    /* The widget can disable scroll masks globally. Keep content below the fixed header. */\n    -webkit-clip-path: inset(var(--khv-online-head-height) 0 0);\n    clip-path: inset(var(--khv-online-head-height) 0 0);\n    -webkit-mask-image: linear-gradient(to bottom, transparent var(--khv-online-head-height),\n        #000 calc(var(--khv-online-head-height) \u002B 1.3em));\n}\n\n[data-khv-online-scene=\u0022full\u0022].khv-online--with-cover .khv-online--results .khv-title-scene__story,\n[data-khv-online-scene=\u0022full\u0022].khv-online--with-cover .khv-online--results .khv-online__facts {\n    visibility: hidden;\n}\n\nbody.khv-tizen-4 [data-khv-online] .khv-online__actions .khv-button.focus {\n    outline: none;\n    box-shadow: 0 0 0 2px #fff;\n}\n\n[data-khv-online].khv-online--with-cover .explorer__files-body \u003E .scroll \u003E .scroll__content {\n    padding: .35em 0 3em;\n}\n\n[data-khv-online] .torrent-list,\n[data-khv-online] .uakino-online__body {\n    box-sizing: border-box;\n    padding-left: var(--khv-online-gutter);\n    padding-right: var(--khv-online-gutter);\n}\n\n[data-khv-online] .khv-online__scene {\n    min-width: 0;\n    width: 100%;\n}\n\n[data-khv-online] .khv-online__scene \u003E .explorer__files-head {\n    margin: 0;\n    padding: 0;\n}\n\n[data-khv-online] .khv-online__cover {\n    isolation: isolate;\n    height: auto;\n    min-height: 13em;\n    margin: 0 0 1.7em;\n    border: 1px solid rgba(255, 255, 255, .14);\n    border-radius: 1.5em;\n    background: #171b22;\n    box-shadow: 0 1em 2.8em rgba(0, 0, 0, .24);\n}\n\n[data-khv-online] .khv-online__cover::before {\n    display: none;\n}\n\n[data-khv-online] .khv-online__cover::after {\n    background: linear-gradient(90deg, rgba(7, 11, 18, .92), rgba(7, 11, 18, .55) 48%, rgba(7, 11, 18, .05)),\n        linear-gradient(0deg, rgba(7, 11, 18, .5), transparent 55%);\n}\n\n[data-khv-online] .khv-online__cover .mobui-online__img {\n    object-position: center 42%;\n}\n\n[data-khv-online] .khv-online__media {\n    position: absolute;\n    top: 0;\n    right: 0;\n    bottom: 0;\n    left: 0;\n    overflow: hidden;\n    border-radius: inherit;\n    pointer-events: none;\n}\n\n[data-khv-online] .nova-hero__body {\n    position: relative;\n    z-index: 2;\n    max-width: 74%;\n    padding: 2em;\n}\n\n[data-khv-online] .khv-online__cover-title {\n    margin: 0 0 .35em;\n    font-size: 2.3em;\n    font-weight: 600;\n    line-height: 1.15;\n    overflow-wrap: break-word;\n}\n\n[data-khv-online] .khv-online__title--wordmark {\n    display: none;\n}\n\n[data-khv-online] .khv-online__cover .khv-online__wordmark,\n[data-khv-online] .khv-uaf-wordmark {\n    position: static;\n    transform: none;\n    display: block;\n    max-width: 80%;\n    width: auto;\n    height: auto;\n    max-height: 5.6em;\n    margin: 0 0 .8em;\n    object-fit: contain;\n    object-position: left center;\n}\n\n[data-khv-online] .nova-hero__meta,\n[data-khv-online] .nova-hero__season {\n    color: #e5e9f0;\n}\n\n[data-khv-online] .nova-hero__meta {\n    margin: 0 0 .7em;\n    font-size: 1.1em;\n    white-space: pre-wrap;\n    opacity: .8;\n}\n\n[data-khv-online] .nova-hero__descr {\n    margin: 0 0 1.2em;\n    overflow: hidden;\n    display: -webkit-box;\n    -webkit-line-clamp: 2;\n    -webkit-box-orient: vertical;\n    font-size: calc(1.05em * var(--khv-description-scale, 1));\n    line-height: 1.5;\n    color: #f1f3f8;\n    opacity: .88;\n    text-shadow: 0 2px 8px rgba(0, 0, 0, .7);\n}\n\n[data-khv-online] .nova-hero__actions {\n    display: flex;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: .65em;\n    min-width: 0;\n}\n\n[data-khv-online] .nova-hero__season {\n    margin: .85em 0 0;\n    opacity: .55;\n}\n\n[data-khv-online] .khv-online__search-progress:not([hidden]) {\n    display: inline-block;\n    width: 4.5em;\n    height: .2em;\n    margin: 0 0 0 .6em;\n    border-radius: 1em;\n    background: rgba(255, 255, 255, .2);\n    vertical-align: middle;\n}\n\n@media (prefers-reduced-motion: reduce) {\n    [data-khv-online] .khv-online__search-progress \u003E div {\n        animation: none;\n    }\n}\n\n[data-khv-online] .nova-hero__progress {\n    position: absolute;\n    z-index: 2;\n    bottom: 0;\n    right: 0;\n    left: 0;\n    height: .3em;\n    background: rgba(255, 255, 255, .2);\n}\n\n[data-khv-online] .nova-hero__progress \u003E div {\n    height: 100%;\n    background: #fff;\n}\n\n[data-khv-online] .khv-online__resume,\n[data-khv-online] .khv-online__source,\n[data-khv-online] .torrent-filter .selector,\n[data-khv-online] .uakino-online__filter.selector {\n    box-sizing: border-box;\n    border: 1px solid rgba(255, 255, 255, .16);\n    border-radius: 999px;\n    background: rgba(35, 40, 50, .85);\n    color: #f5f7fa;\n    box-shadow: inset 0 1px 0 rgba(255, 255, 255, .08);\n}\n\n[data-khv-online] .khv-online__resume {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    gap: .75em;\n    padding: .68em 1.45em;\n    background: rgba(248, 249, 252, .96);\n    color: #111827;\n    font-size: 1.14em;\n    font-weight: 600;\n    line-height: 1.18;\n}\n\n[data-khv-online] .khv-online__resume::before {\n    content: \u0022\u0022;\n    border: .37em solid transparent;\n    border-right: 0;\n    border-left: .56em solid currentColor;\n}\n\n[data-khv-online] .khv-online__resume[hidden],\n[data-khv-online] .khv-online__mobile-info,\n[data-khv-online] .mobui-online__badges,\n[data-khv-online] .khv-online__tools,\n[data-khv-online] .khv-online__episode-meta,\n[data-khv-online] .khv-online__episode-descr,\n[data-khv-online] .khv-online__episode-overlay,\n[data-khv-online] .khv-online__portrait,\n.khv-online__head-title {\n    display: none;\n}\n\n[data-khv-online] .torrent-filter {\n    flex-wrap: wrap;\n    align-items: center;\n    gap: .55em;\n    padding: .4em 0 .9em;\n    background: transparent;\n}\n\n[data-khv-online] .explorer__files-head .torrent-filter \u003E .selector {\n    min-width: 0;\n    min-height: 44px;\n    max-width: 100%;\n    margin: 0;\n    padding: .68em 1.05em;\n}\n\n[data-khv-online] .explorer__files-head \u003E .scroll .scroll__content {\n    padding: 0;\n}\n\n[data-khv-online] .torrent-filter .selector.focus,\n[data-khv-online] .torrent-filter .selector.hover,\n[data-khv-online] .uakino-online__filter.selector.focus {\n    background: rgba(250, 251, 253, .97);\n    color: #111827;\n    border-color: #fff;\n}\n\n[data-khv-online] .torrent-filter .filter--sort \u003E div {\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n}\n\n[data-khv-online] .khv-online__filter-chip {\n    display: flex;\n    align-items: center;\n    gap: .55em;\n    white-space: nowrap;\n}\n\n[data-khv-online] .khv-online__filter-chip[hidden],\n[data-khv-online] .khv-online__filter-more \u003E * {\n    display: none;\n}\n\n[data-khv-online] .khv-online__filter-chip .khv-online__filter-value {\n    min-width: 0;\n    max-width: 12em;\n    overflow: hidden;\n    padding: .33em .52em;\n    border: 1px solid rgba(128, 128, 128, .24);\n    border-radius: .38em;\n    background: rgba(128, 128, 128, .13);\n    font-size: .8em;\n    text-overflow: ellipsis;\n}\n\n[data-khv-online] .explorer__files-head .torrent-filter \u003E .khv-online__filter-more {\n    justify-content: center;\n    min-width: 44px;\n    padding-inline: .65em;\n}\n\n[data-khv-online] .khv-online__filter-more::after {\n    content: \u0022\u22EF\u0022;\n    font-size: 1.25em;\n    line-height: 1;\n}\n\n[data-khv-online] .online-prestige--full,\n[data-khv-online] .uakino-online__item {\n    box-sizing: border-box;\n    min-width: 0;\n}\n\n[data-khv-online=\u0022cards\u0022] .torrent-list,\n[data-khv-online=\u0022cards\u0022] .uakino-online__list {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: flex-start;\n    gap: .85em;\n}\n\n[data-khv-online=\u0022cards\u0022] .torrent-list \u003E * {\n    flex: 0 0 100%;\n    min-width: 0;\n}\n\n[data-khv-online=\u0022cards\u0022] .torrent-list \u003E .online-prestige--full,\n[data-khv-online=\u0022cards\u0022] .uakino-online__list \u003E .uakino-online__item {\n    box-sizing: border-box;\n    flex: 0 0 calc(25% - .65em);\n    max-width: none;\n    margin: 0 0 .4em;\n}\n\n[data-khv-online=\u0022cards\u0022][data-khv-series=\u0022true\u0022] .torrent-list \u003E .online-prestige--full:not(.hide) {\n    flex-direction: column;\n    background: transparent;\n    box-shadow: none;\n    color: inherit;\n    padding: 0;\n    border: 0;\n}\n\n[data-khv-online=\u0022cards\u0022][data-khv-series=\u0022true\u0022] .online-prestige--full .online-prestige__img,\n[data-khv-online=\u0022cards\u0022] .uakino-online__item .uakino-online__thumb {\n    box-sizing: border-box;\n    width: 100%;\n    height: 0;\n    min-height: 0;\n    margin: 0;\n    padding-top: 56.25%;\n    overflow: hidden;\n    border-radius: 1.55em;\n    background: rgba(255, 255, 255, .045);\n    box-shadow: inset 0 1px 0 rgba(255, 255, 255, .22), 0 6px 14px rgba(0, 0, 0, .14);\n}\n\n[data-khv-online=\u0022cards\u0022][data-khv-series=\u0022true\u0022] .online-prestige--full .online-prestige__body {\n    padding: .55em .1em 0;\n    width: 100%;\n    box-sizing: border-box;\n}\n\n[data-khv-online=\u0022cards\u0022][data-khv-series=\u0022true\u0022] .online-prestige--full.focus .online-prestige__img,\n[data-khv-online=\u0022cards\u0022] .uakino-online__item.focus .uakino-online__thumb {\n    outline: 2px solid #fff;\n}\n\n[data-khv-online=\u0022cards\u0022][data-khv-series=\u0022true\u0022] .online-prestige__episode-number {\n    width: auto;\n    height: auto;\n    top: .55em;\n    right: auto;\n    bottom: auto;\n    left: .55em;\n    padding: .2em .42em;\n    border-radius: .5em;\n    background: rgba(15, 20, 28, .8);\n    color: #fff;\n    font-size: .96em;\n    font-weight: 600;\n}\n\n[data-khv-online=\u0022cards\u0022][data-khv-series=\u0022true\u0022] .online-prestige__viewed {\n    top: auto;\n    bottom: .5em;\n    left: .55em;\n}\n\n[data-khv-online=\u0022cards\u0022] .online-prestige__title {\n    min-width: 0;\n    font-size: 1.12em;\n}\n\n[data-khv-online=\u0022cards\u0022] .online-prestige__time,\n[data-khv-online=\u0022cards\u0022] .online-prestige__quality {\n    flex: none;\n    padding-left: .6em;\n    white-space: nowrap;\n    font-size: .85em;\n}\n\n[data-khv-online=\u0022cards\u0022] .online-prestige__info {\n    min-width: 0;\n    overflow: hidden;\n    font-size: .9em;\n}\n\n[data-khv-online=\u0022cards\u0022] .online-prestige__info \u003E span {\n    display: block;\n    min-width: 0;\n    overflow: hidden;\n    white-space: nowrap;\n    text-overflow: ellipsis;\n}\n\n[data-khv-online=\u0022cards\u0022] .online-prestige__info \u003E .khv-episode-rating,\n[data-khv-online=\u0022cards\u0022] .online-prestige-rate {\n    flex: none;\n    white-space: nowrap;\n}\n\n[data-khv-online=\u0022cards\u0022] .online-prestige-split {\n    margin-inline: .45em;\n}\n\n[data-khv-online=\u0022cards\u0022] .online-prestige-rate \u003E span {\n    padding-left: .35em;\n    font-size: 1em;\n}\n\n[data-khv-online][data-khv-series=\u0022false\u0022] .online-prestige--full .online-prestige__img {\n    display: none;\n}\n\n[data-khv-online=\u0022cards\u0022][data-khv-series=\u0022false\u0022] .torrent-list \u003E .online-prestige--full {\n    align-self: stretch;\n    min-height: 5em;\n    border: 1px solid rgba(255, 255, 255, .12);\n    border-radius: .85em;\n    background: rgba(255, 255, 255, .045);\n}\n\n[data-khv-online=\u0022cards\u0022][data-khv-series=\u0022false\u0022] .online-prestige--full .online-prestige__body {\n    min-width: 0;\n    padding: .85em .9em;\n}\n\n[data-khv-online=\u0022cards\u0022][data-khv-series=\u0022false\u0022] .online-prestige--full .online-prestige__title {\n    white-space: normal;\n    overflow-wrap: anywhere;\n}\n\n[data-khv-online=\u0022cards\u0022][data-khv-series=\u0022false\u0022] .online-prestige--full.focus {\n    box-shadow: inset 0 0 0 2px #fff;\n}\n\n[data-khv-online] .khv-uaf-cover {\n    border-radius: 1.5em;\n    overflow: hidden;\n}\n\n[data-khv-online] .uakino-online__hero-bg.khv-online--art {\n    background-image: var(--khv-adapted-cover) !important;\n}\n\n[data-khv-online=\u0022rows\u0022] .uakino-online__list {\n    display: block;\n}\n\n[data-khv-online=\u0022rows\u0022] .uakino-online__list \u003E .uakino-online__item {\n    display: grid;\n    grid-template-columns: 8em minmax(0, 1fr);\n    grid-template-rows: 1fr 1fr;\n    align-items: center;\n    width: 100%;\n    max-width: none;\n    margin: .44em 0;\n}\n\n[data-khv-online=\u0022rows\u0022] .uakino-online__item .uakino-online__thumb {\n    grid-row: 1 / 3;\n    width: 100%;\n}\n\n@media (min-width: 1750px) {\n    [data-khv-online=\u0022cards\u0022] .torrent-list \u003E .online-prestige--full {\n        flex-basis: calc(20% - .7em);\n    }\n}\n\n@media (max-width: 950px) {\n    [data-khv-online=\u0022cards\u0022] .torrent-list \u003E .online-prestige--full,\n    [data-khv-online=\u0022cards\u0022] .uakino-online__list \u003E .uakino-online__item {\n        flex-basis: calc(33.333% - .6em);\n    }\n}\n\n@media (min-width: 641px) {\n    [data-khv-online=\u0022cards\u0022][data-khv-series=\u0022true\u0022] .torrent-list \u003E .online-prestige--full.focus {\n        outline: 2px solid #fff;\n        outline-offset: -2px;\n    }\n\n    [data-khv-online=\u0022cards\u0022][data-khv-series=\u0022true\u0022] .torrent-list \u003E .online-prestige--full.focus::after {\n        content: none;\n    }\n\n    [data-khv-online=\u0022cards\u0022][data-khv-series=\u0022true\u0022] .online-prestige--full.focus .online-prestige__img {\n        outline: none;\n    }\n\n    body.khv-tizen-4 [data-khv-online=\u0022cards\u0022] .torrent-list {\n        --khv-episode-columns: 4;\n        gap: 0;\n    }\n\n    body.khv-tizen-4 [data-khv-online=\u0022cards\u0022] .torrent-list \u003E .online-prestige--full {\n        flex-basis: calc(100% / var(--khv-episode-columns) - .85em);\n        margin: 0 .85em 1.25em 0;\n    }\n\n}\n\n@media (min-width: 1750px) {\n    body.khv-tizen-4 [data-khv-online=\u0022cards\u0022] .torrent-list { --khv-episode-columns: 5; }\n}\n\n@media (max-width: 950px) {\n    body.khv-tizen-4 [data-khv-online=\u0022cards\u0022] .torrent-list { --khv-episode-columns: 3; }\n}\n\n/* Fluidity mobile online */\n@media (max-width: 640px) {\n    [data-khv-online] {\n        --khv-online-gutter: 16px;\n        --mu-sans: system-ui, sans-serif;\n        --mu-mono: monospace;\n        --mu-glass: rgba(41, 41, 41, .32);\n        --mu-glass-border: rgba(255, 255, 255, .08);\n        --mu-text-2: rgba(255, 255, 255, .64);\n        --mu-text-3: rgba(255, 255, 255, .48);\n    }\n\n    [data-khv-online] .mobui-online__poster {\n        min-height: 0;\n        height: 220px;\n        height: clamp(170px, 55vw, 260px);\n        border-radius: 16px;\n        margin-bottom: 16px;\n        background: rgba(255, 255, 255, .04);\n        box-shadow: none;\n    }\n\n    [data-khv-online] .mobui-online__poster::before {\n        display: block;\n    }\n\n    [data-khv-online] .mobui-online__poster::after {\n        background: linear-gradient(180deg, transparent 55%, rgba(0, 0, 0, .48) 100%);\n    }\n\n    [data-khv-online] .mobui-online__poster .nova-hero__body {\n        position: static;\n        padding: 0;\n    }\n\n    [data-khv-online] .mobui-online__poster .mobui-online__logo {\n        position: absolute;\n        z-index: 2;\n        left: 50%;\n        top: 45%;\n        max-width: 60%;\n        max-height: 72px;\n        margin: 0;\n        transform: translate(-50%, -50%);\n    }\n\n    [data-khv-online] .mobui-online__poster .nova-hero__meta,\n    [data-khv-online] .mobui-online__poster .nova-hero__descr,\n    [data-khv-online] .mobui-online__poster .khv-online__cover-title,\n    [data-khv-online] .mobui-online__poster .nova-hero__season {\n        display: none;\n    }\n\n    [data-khv-online] .mobui-online__badges {\n        position: absolute;\n        inset: 16px 16px auto;\n        z-index: 3;\n        display: flex;\n        flex-wrap: wrap;\n        gap: 4px;\n    }\n\n    [data-khv-online] .mobui-online__badges .nova-badge {\n        overflow: hidden;\n        text-overflow: ellipsis;\n        white-space: nowrap;\n        padding: 4px 8px;\n        border-radius: 8px;\n        background: rgba(41, 41, 41, .58);\n        font: 500 11px/14px var(--mu-mono);\n    }\n\n    [data-khv-online] .mobui-online__bottom {\n        position: absolute;\n        left: 16px;\n        right: 16px;\n        bottom: 16px;\n        z-index: 3;\n        display: flex;\n        flex-wrap: nowrap;\n        justify-content: space-between;\n        gap: 8px;\n    }\n\n    [data-khv-online]:not([data-khv-online-scene]) .khv-online--searching .mobui-online__bottom {\n        bottom: 44px;\n    }\n\n    [data-khv-online]:not([data-khv-online-scene]) .khv-online--searching .nova-hero__season {\n        position: absolute;\n        z-index: 3;\n        left: 16px;\n        right: 16px;\n        bottom: 16px;\n        display: block;\n        margin: 0;\n    }\n\n    [data-khv-online] .mobui-online__watch {\n        padding: 10px 16px;\n        gap: 8px;\n        min-width: 0;\n        background: #fff;\n        color: #292929;\n        font: 650 14px/18px var(--mu-sans);\n    }\n\n    [data-khv-online] .khv-online__mobile-info {\n        display: flex;\n        flex-direction: column;\n        gap: 16px;\n        margin: 0 0 16px;\n        padding-bottom: 20px;\n        border-bottom: 1px solid var(--mu-glass-border);\n    }\n\n    [data-khv-online] .mobui-online__title {\n        margin: 8px 0 0;\n        color: #fff;\n        font: 500 32px/40px var(--mu-sans);\n        overflow-wrap: break-word;\n    }\n\n    [data-khv-online] .mobui-online__meta {\n        margin: -8px 0 0;\n        color: var(--mu-text-2);\n        font: 500 12px/14px var(--mu-mono);\n        overflow-wrap: break-word;\n    }\n\n    [data-khv-online] .mobui-online__rates {\n        display: flex;\n        gap: 8px;\n    }\n\n    [data-khv-online] .mobui-online__rate {\n        display: flex;\n        flex: 1;\n        min-width: 0;\n        flex-direction: column;\n        align-items: center;\n        gap: 4px;\n        padding: 8px;\n        border: 1px solid var(--mu-glass-border);\n        border-radius: 12px;\n        background: var(--mu-glass);\n    }\n\n    [data-khv-online] .mobui-online__rate b {\n        font: 500 16px/20px var(--mu-mono);\n    }\n\n    [data-khv-online] .mobui-online__rate small {\n        color: var(--mu-text-2);\n        font: 500 10px/12px var(--mu-mono);\n    }\n\n    [data-khv-online] .mobui-online__descr {\n        display: -webkit-box;\n        overflow: hidden;\n        margin: 0;\n        font: 400 calc(16px * var(--khv-description-scale, 1))/1.5 var(--mu-sans);\n        -webkit-line-clamp: 2;\n        -webkit-box-orient: vertical;\n    }\n\n    [data-khv-online] .mobui-online__ctl,\n    [data-khv-online] .explorer__files-head .torrent-filter .selector {\n        align-self: flex-start;\n        background: var(--mu-glass);\n        border: 1px solid var(--mu-glass-border);\n        border-radius: 12px;\n        color: #fff;\n        font: 500 14px/16px var(--mu-sans);\n    }\n\n    [data-khv-online] .khv-online__layout:not([hidden]) {\n        display: inline-flex;\n        align-items: center;\n        margin-left: auto;\n        padding: 0 12px;\n    }\n\n    [data-khv-online=\u0022cards\u0022] .khv-online__layout \u003E :last-child,\n    [data-khv-online=\u0022rows\u0022] .khv-online__layout \u003E :first-child {\n        display: none;\n    }\n\n    [data-khv-online] .explorer__files-head .torrent-filter {\n        display: flex;\n        align-items: stretch;\n        gap: 8px;\n        width: 100%;\n        box-sizing: border-box;\n        padding: 0 0 12px;\n    }\n\n    [data-khv-online] .explorer__files-head .torrent-filter .filter--sort {\n        flex-basis: 100%;\n    }\n\n    [data-khv-online] .explorer__files-head .torrent-filter .filter--sort \u003E div {\n        margin-left: auto;\n    }\n\n    [data-khv-online=\u0022cards\u0022] .uakino-online__list \u003E .uakino-online__item {\n        flex-basis: 100%;\n    }\n\n    [data-khv-online=\u0022cards\u0022][data-khv-series=\u0022false\u0022] .torrent-list \u003E .online-prestige--full {\n        flex-basis: calc(50% - .45em);\n    }\n\n    [data-khv-online=\u0022cards\u0022] .uakino-online__item .uakino-online__thumb {\n        border-radius: 16px;\n    }\n}\n\n@media (max-width: 370px) {\n    [data-khv-online=\u0022cards\u0022][data-khv-series=\u0022false\u0022] .torrent-list \u003E .online-prestige--full {\n        flex-basis: 100%;\n    }\n}\n\nbody.khv-online-fullscreen .wrap__content {\n    padding-top: 0;\n}\n\nbody.khv-online-fullscreen .activity--active \u003E .activity__body {\n    transform: none !important;\n}\n\n[data-khv-online-scene=\u0022full\u0022] .explorer__files-body \u003E .scroll,\n[data-khv-online-scene=\u0022full\u0022] .uakino-online \u003E .scroll {\n    height: var(--khv-title-viewport-height, 100vh) !important;\n    -webkit-mask-image: none;\n    mask-image: none;\n}\n\n[data-khv-online-scene=\u0022full\u0022].khv-online--with-cover .explorer__files-body \u003E .scroll \u003E .scroll__content,\n[data-khv-online-scene=\u0022full\u0022] .uakino-online \u003E .scroll \u003E .scroll__content {\n    padding-top: 0;\n}\n\n[data-khv-online-scene=\u0022full\u0022] .khv-online__scene {\n    --khv-online-bleed: calc(100% \u002B var(--khv-online-gutter) \u002B var(--khv-online-gutter));\n    position: relative;\n    isolation: isolate;\n    display: flex;\n    flex-direction: column;\n    justify-content: flex-start;\n    box-sizing: border-box;\n    flex: 0 0 var(--khv-online-bleed);\n    width: var(--khv-online-bleed);\n    min-height: var(--khv-title-viewport-height, 100vh);\n    margin: 0 calc(-1 * var(--khv-online-gutter));\n    padding: var(--khv-title-top) var(--khv-title-gutter) 4vh;\n    padding-bottom: clamp(1em, 4vh, 3em);\n    background: #1d1f20;\n}\n\n[data-khv-online-scene=\u0022full\u0022] .khv-online__cover,\n[data-khv-online-scene=\u0022full\u0022] .khv-uaf-cover {\n    position: static;\n    isolation: auto;\n    overflow: visible;\n    height: auto;\n    min-height: 0;\n    margin: 0 0 1.25em;\n    padding: 0;\n    border: 0;\n    border-radius: 0;\n    background: transparent;\n    box-shadow: none;\n}\n\n[data-khv-online-scene=\u0022full\u0022] .khv-online__cover::before,\n[data-khv-online-scene=\u0022full\u0022] .khv-online__cover::after,\n[data-khv-online-scene=\u0022full\u0022] .uakino-online__hero-shade {\n    display: none;\n}\n\n[data-khv-online-scene=\u0022full\u0022] .khv-online__cover {\n    min-height: calc(var(--khv-title-viewport-height, 100vh) - var(--khv-title-top));\n    margin-bottom: 0;\n}\n\n[data-khv-online-scene=\u0022full\u0022] .khv-online__media,\n[data-khv-online-scene=\u0022full\u0022] .uakino-online__hero-bg {\n    bottom: auto;\n    height: var(--khv-title-art-height);\n    z-index: -1;\n    background-position: var(--khv-title-crop);\n}\n\n[data-khv-online-scene=\u0022full\u0022] .khv-online__cover .khv-online__cover-art {\n    display: block;\n    object-position: var(--khv-title-crop);\n    pointer-events: none;\n}\n\n[data-khv-online-scene=\u0022full\u0022] .uakino-online__hero-bg {\n    opacity: 1;\n    pointer-events: none;\n}\n\n[data-khv-online-scene=\u0022full\u0022] .khv-online__cover .nova-hero__body {\n    position: relative;\n    z-index: 2;\n    width: 100%;\n    max-width: none;\n    padding: 0;\n}\n\n[data-khv-online-scene=\u0022full\u0022] .khv-online__cover .khv-title-scene__logo {\n    position: static;\n    max-width: var(--khv-title-logo-width);\n    max-height: var(--khv-title-logo-height);\n    margin: 0;\n    transform: none;\n    object-position: left bottom;\n}\n\n[data-khv-online-scene=\u0022full\u0022] .khv-online__cover-copy \u003E .khv-online__wordmark,\n[data-khv-online-scene=\u0022full\u0022] .khv-online__cover-copy \u003E .khv-online__cover-title,\n[data-khv-online-scene=\u0022full\u0022] .khv-online__cover-copy \u003E .nova-hero__meta,\n[data-khv-online-scene=\u0022full\u0022] .khv-online__cover-copy \u003E .nova-hero__descr,\n[data-khv-online-scene=\u0022full\u0022] .uakino-online__head-text {\n    display: none;\n}\n\n[data-khv-online-scene=\u0022full\u0022] .nova-hero__actions {\n    min-height: var(--khv-title-actions-height);\n    margin-top: var(--khv-title-actions-gap);\n}\n\n[data-khv-online-scene=\u0022full\u0022] .khv-online__resume {\n    min-height: var(--khv-title-actions-height);\n}\n\n[data-khv-online-scene=\u0022full\u0022] .khv-online__scene \u003E .khv-online__tools,\n[data-khv-online-scene=\u0022full\u0022] .khv-uaf-scene \u003E .uakino-online__filters,\n[data-khv-online-scene=\u0022full\u0022] .khv-uaf-scene \u003E .uakino-online__tabs {\n    position: relative;\n    z-index: 3;\n}\n\n[data-khv-online-scene=\u0022full\u0022] .khv-online__mobile-info,\n[data-khv-online-scene=\u0022full\u0022] .mobui-online__badges,\n[data-khv-online-scene=\u0022full\u0022] .uakino-online__poster {\n    display: none;\n}\n\n@media (max-width: 640px) {\n    [data-khv-online-scene=\u0022full\u0022] .khv-online__cover .nova-hero__season:not([hidden]) {\n        display: block;\n    }\n\n    [data-khv-online-scene=\u0022full\u0022] .mobui-online__bottom {\n        position: relative;\n        inset: auto;\n        justify-content: flex-start;\n        flex-wrap: wrap;\n    }\n}\n\n@media (max-width: 640px) {\n    body.khv-reference-online .navigation-bar__body {\n        background: rgba(37, 34, 33, .74);\n        -webkit-backdrop-filter: blur(20px);\n        backdrop-filter: blur(20px);\n        border-radius: 999px;\n    }\n\n    .khv-online__head-title {\n        display: block;\n        overflow: hidden;\n        margin-top: 4px;\n        color: rgba(255, 255, 255, .6);\n        font: 500 11px/14px monospace;\n        text-overflow: ellipsis;\n        white-space: nowrap;\n    }\n\n    [data-khv-online][data-khv-series] .explorer__files-body \u003E .scroll {\n        background: var(--khv-online-tint, #242222);\n    }\n\n    [data-khv-online] .khv-online__tools {\n        display: flex;\n        justify-content: space-between;\n        gap: 10px;\n        margin: 12px 0 0;\n        padding: 12px 0 0;\n        border-top: 1px solid var(--mu-glass-border);\n    }\n\n    [data-khv-online] .khv-online__tools[hidden] {\n        display: none;\n    }\n\n    [data-khv-online] .khv-online__reverse:not([hidden])::before {\n        content: \u0022\u21C5\u0022;\n        margin-right: 7px;\n        font-size: 1.25em;\n    }\n\n    [data-khv-online=\u0022cards\u0022] .khv-online__layout:not([hidden])::before {\n        content: \u0022\u2261\u0022;\n        margin-right: 7px;\n        font-size: 1.25em;\n    }\n\n    [data-khv-online=\u0022rows\u0022] .khv-online__layout:not([hidden])::before {\n        content: \u0022\u25A6\u0022;\n        margin-right: 7px;\n    }\n\n    [data-khv-online][data-khv-series=\u0022true\u0022] .torrent-list {\n        display: flex;\n        flex-flow: column nowrap;\n        align-items: stretch;\n        gap: 18px;\n    }\n\n    [data-khv-online][data-khv-series=\u0022true\u0022] .torrent-list \u003E * {\n        flex: 0 0 auto;\n    }\n\n    [data-khv-online].khv-online--reversed .torrent-list \u003E .online-prestige--full {\n        order: calc(100000 - var(--khv-episode-index, 0));\n    }\n\n    [data-khv-online=\u0022cards\u0022][data-khv-series=\u0022false\u0022].khv-online--single-result .torrent-list \u003E .online-prestige--full {\n        flex-basis: 100%;\n    }\n\n    [data-khv-online][data-khv-series=\u0022true\u0022] .torrent-list \u003E .online-prestige--full:not(.hide) {\n        display: block;\n        position: relative;\n        box-sizing: border-box;\n        flex: none;\n        margin: 0;\n        padding: 0;\n        border: 0;\n        border-radius: 0;\n        background: transparent;\n        color: inherit;\n        box-shadow: none;\n    }\n\n    [data-khv-online=\u0022rows\u0022][data-khv-series=\u0022true\u0022] .torrent-list \u003E .online-prestige--full:not(.hide) {\n        display: grid;\n        grid-template-columns: minmax(0, 32%) minmax(0, 1fr);\n        align-items: center;\n        gap: 16px;\n    }\n\n    [data-khv-online][data-khv-series=\u0022true\u0022] .online-prestige__body {\n        display: flex;\n        flex-direction: column;\n        gap: 7px;\n        min-width: 0;\n        padding: 0;\n    }\n\n    [data-khv-online=\u0022cards\u0022][data-khv-series=\u0022true\u0022] .online-prestige--full .online-prestige__body {\n        padding-top: 12px;\n    }\n\n    [data-khv-online][data-khv-series=\u0022true\u0022] .online-prestige--full .online-prestige__img {\n        position: relative;\n        width: 100%;\n        min-height: 0;\n        height: auto;\n        margin: 0;\n        padding: 0;\n        overflow: hidden;\n        border-radius: 16px;\n        background: rgba(255, 255, 255, .055);\n    }\n\n    [data-khv-online][data-khv-series=\u0022true\u0022] .online-prestige--full .online-prestige__img::before {\n        content: \u0022\u0022;\n        display: block;\n        padding-bottom: 61%;\n    }\n\n    [data-khv-online=\u0022rows\u0022][data-khv-series=\u0022true\u0022] .online-prestige--full .online-prestige__img::before {\n        padding-bottom: 100%;\n    }\n\n    [data-khv-online=\u0022rows\u0022][data-khv-series=\u0022true\u0022] .online-prestige--full .online-prestige__img {\n        border-radius: 9px;\n    }\n\n    [data-khv-online][data-khv-series=\u0022true\u0022] .online-prestige__img \u003E img {\n        border-radius: inherit;\n        object-position: center;\n    }\n\n    [data-khv-online][data-khv-series=\u0022true\u0022] .online-prestige__viewed {\n        top: 8px;\n        right: 8px;\n        bottom: auto;\n        left: auto;\n        z-index: 2;\n    }\n\n    [data-khv-online][data-khv-series=\u0022true\u0022] .online-prestige__episode-number,\n    [data-khv-online][data-khv-series=\u0022true\u0022] .online-prestige__time,\n    [data-khv-online][data-khv-series=\u0022true\u0022] .online-prestige__footer,\n    [data-khv-online=\u0022cards\u0022][data-khv-series=\u0022true\u0022] .online-prestige__timeline,\n    [data-khv-online=\u0022rows\u0022] .khv-online__episode-progress {\n        display: none;\n    }\n\n    [data-khv-online] .khv-online__episode-meta {\n        display: flex;\n        align-items: center;\n        gap: 6px;\n        min-height: 1.15em;\n    }\n\n    .khv-online__quality,\n    .khv-online__episode-rating,\n    .khv-online__episode-overlay \u003E span {\n        padding: 4px 6px;\n        border-radius: 6px;\n        background: rgba(25, 25, 25, .56);\n        font: 600 11px/14px monospace;\n    }\n\n    .khv-online-sheet .khv-online__quality {\n        flex: none;\n        background: #f4f4f4;\n        color: #292929;\n    }\n\n    .khv-online__episode-date {\n        overflow: hidden;\n        margin-left: auto;\n        color: rgba(255, 255, 255, .64);\n        font-size: 12px;\n        text-overflow: ellipsis;\n        white-space: nowrap;\n    }\n\n    [data-khv-online][data-khv-series=\u0022true\u0022] .online-prestige__title {\n        font: 500 16px/21px var(--mu-sans);\n    }\n\n    [data-khv-online] .khv-online__episode-descr:not([hidden]) {\n        display: -webkit-box;\n        overflow: hidden;\n        margin: 0;\n        -webkit-box-orient: vertical;\n        -webkit-line-clamp: 3;\n        color: rgba(255, 255, 255, .72);\n        font: 400 13px/19px var(--mu-sans);\n    }\n\n    [data-khv-online=\u0022rows\u0022] .khv-online__episode-descr:not([hidden]) {\n        -webkit-line-clamp: 2;\n    }\n\n    [data-khv-online=\u0022rows\u0022] .online-prestige__timeline {\n        order: 1;\n    }\n\n    [data-khv-online] .khv-online__episode-overlay {\n        position: absolute;\n        inset: 0;\n        display: block;\n        pointer-events: none;\n    }\n\n    .khv-online__episode-overlay \u003E span { position: absolute; }\n    .khv-online__episode-number { top: 8px; left: 8px; }\n    .khv-online__episode-time { right: 8px; bottom: 14px; }\n    .khv-online__episode-percent { left: 8px; bottom: 14px; }\n\n    .khv-online__episode-progress {\n        position: absolute;\n        right: 8px;\n        bottom: 6px;\n        left: 8px;\n        height: 4px;\n        overflow: hidden;\n        border-radius: 4px;\n        background: rgba(255, 255, 255, .34);\n    }\n\n    .khv-online__episode-progress \u003E div { height: 100%; background: #fff; }\n\n    .khv-online-sheet .selectbox__layer {\n        background: rgba(0, 0, 0, .66);\n        -webkit-backdrop-filter: none;\n        backdrop-filter: none;\n    }\n\n    .khv-online-sheet .selectbox__content {\n        top: auto;\n        bottom: 0;\n        left: 0;\n        width: 100%;\n        max-height: 90vh;\n        height: auto !important;\n        border: 1px solid rgba(255, 255, 255, .1);\n        border-radius: 32px 32px 0 0;\n        background: var(--khv-online-tint, #252220);\n        box-shadow: 0 -10px 38px rgba(0, 0, 0, .28);\n    }\n\n    body.selectbox--open .khv-online-sheet .selectbox__content { transform: none; }\n\n    .khv-online-sheet .selectbox__head {\n        display: flex;\n        align-items: center;\n        justify-content: space-between;\n        gap: 12px;\n        padding: 16px 16px 14px 24px;\n    }\n\n    .khv-online-sheet .selectbox__title { font: 400 24px/32px system-ui, sans-serif; }\n\n    .khv-online-sheet__close {\n        width: 44px;\n        height: 44px;\n        padding: 0;\n        border: 1px solid rgba(255, 255, 255, .08);\n        border-radius: 50%;\n        background: rgba(255, 255, 255, .1);\n        color: #fff;\n        font: 400 25px/1 system-ui, sans-serif;\n    }\n\n    .khv-online-sheet .selectbox__body { min-height: 0; height: auto !important; }\n    .khv-online-sheet .selectbox__body \u003E .scroll { max-height: 66vh; mask-image: none; }\n    .khv-online-sheet .selectbox__body .scroll__content { padding: 0 8px calc(18px \u002B env(safe-area-inset-bottom, 0px)); }\n\n    .khv-online-sheet .selectbox-item {\n        display: flex;\n        align-items: center;\n        min-height: 46px;\n        padding: 8px 40px 8px 16px;\n        border-radius: 16px;\n    }\n\n    .khv-online-sheet .selectbox-item__title { font: 500 16px/22px system-ui, sans-serif; }\n    .khv-online-sheet .selectbox-item__title .khv-online__quality { margin-right: 8px; }\n    .khv-online-sheet .selectbox-item.selected { background: #fff; color: #292929; }\n\n    .khv-online-sheet .selectbox-item.selected::after {\n        content: \u0022\u2713\u0022;\n        display: grid;\n        place-items: center;\n        top: 50%;\n        right: 16px;\n        width: 18px;\n        height: 18px;\n        margin: 0;\n        border: 1px solid currentColor;\n        border-radius: 50%;\n        font: 600 12px/1 system-ui, sans-serif;\n        transform: translateY(-50%);\n    }\n\n    .khv-online-sheet__status {\n        position: absolute;\n        top: 50%;\n        right: 22px;\n        width: 6px;\n        height: 6px;\n        border-radius: 50%;\n        background: #66c980;\n        transform: translateY(-50%);\n    }\n\n    .khv-online-sheet .selected .khv-online-sheet__status { right: 45px; }\n    .khv-online-sheet__status--offline { background: #938b83; }\n}\n\n@media (max-width: 959px) and (orientation: portrait) {\n    [data-khv-online].khv-online--portrait .khv-online__scene {\n        min-height: 0;\n    }\n\n    [data-khv-online].khv-online--portrait .mobui-online__badges {\n        position: absolute;\n        z-index: 3;\n        display: flex;\n        flex-wrap: wrap;\n        inset: 80px 70px auto var(--khv-title-gutter);\n        gap: 4px;\n    }\n\n}\n\n[data-khv-online] .khv-online__cover .nova-hero__body {\n    max-width: none;\n}\n\n[data-khv-online] .khv-online__cover .nova-hero__descr {\n    max-width: 44em;\n}\n\n[data-khv-online] .khv-online__actions \u003E .explorer__files-head {\n    flex: 1 1 100%;\n    min-width: 0;\n    margin: 0;\n    padding: 0;\n}\n\n[data-khv-online] .khv-online__actions \u003E .explorer__files-head \u003E .scroll,\n[data-khv-online] .khv-online__actions .explorer__files-head .scroll__content {\n    overflow: visible;\n}\n\n[data-khv-online] .khv-online__actions .explorer__files-head .scroll__body {\n    width: 100% !important;\n    transform: none !important;\n}\n\n[data-khv-online] .khv-online__actions .torrent-filter {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    gap: 0;\n    min-width: 0;\n    margin: 0;\n    padding: 0;\n    white-space: normal;\n}\n\n[data-khv-online] .khv-online__actions .filter--sort,\n[data-khv-online] .khv-online__actions .filter--back {\n    display: none !important;\n}\n\n[data-khv-online] .khv-online__actions .torrent-filter \u003E .selector,\n[data-khv-online] .khv-online__actions \u003E .khv-online__source {\n    display: inline-flex;\n    flex: 0 0 auto;\n    align-items: center;\n    min-width: 44px;\n    min-height: var(--khv-title-actions-height, 44px);\n    max-width: 100%;\n    padding: .42em .85em;\n    margin: 0 .45em .45em 0;\n    border-radius: 999px;\n    white-space: nowrap;\n    font-size: 1em;\n    font-size: clamp(12px, 1.18vw, 21px);\n    line-height: 1.25;\n}\n\n[data-khv-online] .khv-online__actions .torrent-filter \u003E .selector[hidden],\n[data-khv-online] .khv-online__actions .khv-online__resume[hidden] {\n    display: none;\n}\n\n[data-khv-online] .khv-online__actions .khv-online__resume,\n[data-khv-online] .khv-online__source {\n    order: -4;\n}\n\n[data-khv-online] .khv-online__actions .source-order-filter-button {\n    order: -3;\n}\n\n[data-khv-online] .khv-online__actions .filter--filter {\n    order: -2;\n}\n\n[data-khv-online] .khv-online__actions .khv-online__filter-chip {\n    order: -1;\n}\n\n[data-khv-online] .khv-online__actions .khv-online__source {\n    align-items: center;\n    gap: .55em;\n    max-width: 24em;\n}\n\n[data-khv-online] .khv-online__source--recovery:not(.focus):not(:focus):not(:hover) {\n    border-color: rgba(255, 255, 255, .54);\n    background-color: rgba(35, 40, 50, .96);\n}\n\n[data-khv-online] .khv-online__source-caption { flex: none; }\n\n[data-khv-online] .khv-online__source-name:not([hidden]) {\n    display: block;\n    min-width: 0;\n    max-width: 12em;\n    padding: .33em .52em;\n    overflow: hidden;\n    border-radius: .38em;\n    background: rgba(128, 128, 128, .24);\n    font-size: .8em;\n    text-overflow: ellipsis;\n}\n\n[data-khv-online] .khv-online__resume-episode:not([hidden])::before {\n    content: \u0022\u00B7\u0022;\n    margin-right: .55em;\n    opacity: .65;\n}\n\n[data-khv-online] .khv-online__actions .filter--search {\n    gap: .5em;\n}\n\n@media (min-width: 641px) {\n    [data-khv-online] .khv-online__actions .torrent-filter \u003E .filter--search {\n        flex: 1 1 44px;\n        max-width: 11em;\n        max-width: -webkit-max-content;\n        max-width: max-content;\n    }\n\n    [data-khv-online] .khv-online__actions .filter--search \u003E svg {\n        flex: none;\n    }\n\n    [data-khv-online] .khv-online__actions .filter--search \u003E div {\n        min-width: 0;\n        margin-left: 0;\n        overflow: hidden;\n        white-space: nowrap;\n        text-overflow: ellipsis;\n    }\n}\n\n[data-khv-online] .khv-online__actions .khv-online__filter-more::after {\n    content: \u0022\u0424\u0456\u043B\u044C\u0442\u0440\u0438\u0022;\n    font-size: inherit;\n}\n\n@media (max-width: 959px) and (orientation: portrait) {\n    [data-khv-online] .khv-online__scene \u003E .khv-online__facts {\n        margin: 0 0 1em;\n        font-size: 12px;\n        font-size: max(12px, .9em);\n    }\n}\n\n@media (max-width: 640px) {\n    [data-khv-online] .khv-online__actions .torrent-filter \u003E .selector,\n    [data-khv-online] .khv-online__actions \u003E .khv-online__source {\n        padding-left: 8px;\n        padding-right: 8px;\n        min-height: 44px;\n        margin: 0 5px 5px 0;\n    }\n\n    [data-khv-online] .khv-online__actions .khv-online__resume {\n        gap: 4px;\n    }\n\n    [data-khv-online] .khv-online__source-name:not([hidden]) {\n        display: none;\n    }\n\n    [data-khv-online] .khv-online__actions .khv-online__filter-chip .khv-online__filter-value {\n        max-width: 9em;\n    }\n}\n\n@media (max-width: 480px) {\n    [data-khv-online] .khv-online__actions .source-order-filter-button,\n    [data-khv-online] .khv-online__actions .filter--filter,\n    [data-khv-online] .khv-online__actions .filter--search {\n        justify-content: center;\n        width: 44px;\n    }\n\n    [data-khv-online] .khv-online__actions .source-order-filter-button \u003E span,\n    [data-khv-online] .khv-online__actions .filter--filter \u003E span,\n    [data-khv-online] .khv-online__actions .filter--filter \u003E div {\n        position: absolute;\n        width: 1px;\n        height: 1px;\n        overflow: hidden;\n        clip: rect(0, 0, 0, 0);\n    }\n\n    [data-khv-online] .khv-online__actions .source-order-filter-button::after,\n    [data-khv-online] .khv-online__actions .filter--filter::after {\n        font-size: 20px;\n        line-height: 1;\n    }\n\n    [data-khv-online] .khv-online__actions .source-order-filter-button::after { content: \u0022\u21C5\u0022; }\n    [data-khv-online] .khv-online__actions .filter--filter::after { content: \u0022\u2637\u0022; font-size: 20px; }\n    [data-khv-online] .khv-online__resume-episode:not([hidden])::before { display: none; }\n    [data-khv-online] .khv-online__resume-episode { font-size: .8em; }\n}\n\n@media (max-width: 360px) {\n    [data-khv-online]:not([data-khv-online-scene]) .mobui-online__bottom {\n        left: 6px;\n        right: 6px;\n    }\n\n    [data-khv-online] .khv-online__actions .khv-online__resume-episode {\n        display: none;\n    }\n\n    [data-khv-online] .khv-online__actions .torrent-filter \u003E .selector {\n        margin-right: 3px;\n    }\n}\n\n@media (prefers-reduced-motion: reduce) {\n    [data-khv-online] .khv-online__scene * {\n        transition: none;\n    }\n}\n",
};
var Lampa = window.Lampa;
var PREFIX = 'kinohub_vision_';
var NAME = 'KinoHub Vision';
var SLOGAN = 'KinoHub Vision — новий погляд на LampaUa.';
var descriptionSizes = { standard: 'Стандартний', larger: 'Трохи більший', large: 'Великий' };
var artworkQualities = { auto: 'Авто', hd: 'HD', fhd: 'Full HD', uhd: '4K / оригінал' };
var ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">' +
    '<path d="M1.8 12c2.6-4.2 6.2-6.5 10.2-6.5s7.6 2.3 10.2 6.5c-2.6 4.2-6.2 6.5-10.2 6.5S4.4 16.2 1.8 12Z" ' +
    'stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>' +
    '<path d="M10.2 9.2a.5.5 0 0 0-.8.4v4.8a.5.5 0 0 0 .8.4l4-2.4a.5.5 0 0 0 0-.8l-4-2.4Z" fill="currentColor"/>' +
    '</svg>';

function element(tag, className, value) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (value) node.textContent = value;
    return node;
}

function addStyle(name) {
    var style = element('style');
    style.setAttribute('data-khv-style', name);
    style.textContent = styles[name];
    (document.head || document.documentElement).appendChild(style);
    return function () { remove(style); };
}

function remove(node) {
    if (node && node.parentNode) node.parentNode.removeChild(node);
}

function read(key, fallback) {
    return Lampa.Storage.get(PREFIX + key, fallback);
}

function enabled(key, fallback) {
    var value = read(key, fallback);
    return value === true || value === 'true';
}

function choice(key, values, fallback) {
    var value = read(key, fallback);
    return Object.prototype.hasOwnProperty.call(values, value) ? value : fallback;
}

function monochromeMode(key, findSurface) {
    var root = null;
    var focused = null;
    var navigator = window.Navigator;
    var spatial = navigator && typeof navigator.follow === 'function' && typeof navigator.removeListener === 'function'
        && typeof navigator.getFocusedElement === 'function';

    function focus(node) {
        var surface = root && node && node.closest && root.contains(node) ? findSurface(node) : null;
        if (surface === focused) return;
        if (focused) focused.classList.remove('khv-monochrome-focus');
        focused = surface;
        if (focused) focused.classList.add('khv-monochrome-focus');
    }

    function spatialFocus(event) { focus(event.elem); }
    function spatialBlur() { focus(null); }
    function domFocus(event) { focus(event.target); }
    function domBlur(event) { focus(event.relatedTarget); }

    return function sync(view) {
        var next = view && enabled(key, false) ? view : null;
        if (next === root) return;
        if (root) {
            root.classList.remove('khv-monochrome');
            root.removeEventListener('focusin', domFocus);
            root.removeEventListener('focusout', domBlur);
            if (spatial) {
                navigator.removeListener('focus', spatialFocus);
                navigator.removeListener('unfocus', spatialBlur);
            }
            focus(null);
        }
        root = next;
        if (!root) return;
        root.classList.add('khv-monochrome');
        root.addEventListener('focusin', domFocus);
        root.addEventListener('focusout', domBlur);
        if (spatial) {
            navigator.follow('focus', spatialFocus);
            navigator.follow('unfocus', spatialBlur);
        }
        var active = document.activeElement;
        focus(root.contains(active) ? active : spatial && navigator.getFocusedElement());
    };
}

function imageUrl(path, size) {
    if (typeof path === 'string' && /^\/[\w.-]+\.(jpg|jpeg|png|webp)$/i.test(path)
        && Lampa.TMDB && typeof Lampa.TMDB.image === 'function') {
        return Lampa.TMDB.image('t/p/' + size + path);
    }
    return '';
}

function artworkQuality(module) {
    return setting(module + '_image_quality', 'Якість зображень', 'select', 'auto', artworkQualities,
        'Впливає на обкладинку й фон. Режим 4K використовує оригінал TMDB.');
}

function artworkUrl(module, path, portrait) {
    var mode = choice(module + '_image_quality', artworkQualities, 'auto');
    var size;
    if (mode === 'uhd') size = 'original';
    else if (mode === 'fhd') size = portrait ? 'w780' : 'w1920_and_h1080_bestv2';
    else if (mode === 'hd') size = portrait ? 'w500' : 'w1280';
    else {
        var pixels = window.innerWidth * Math.min(2, window.devicePixelRatio || 1);
        if (portrait) size = pixels <= 500 ? 'w500' : 'w780';
        else if (pixels <= 780) size = 'w780';
        else if (pixels <= 1280) size = 'w1280';
        else size = pixels < 3200 ? 'w1920_and_h1080_bestv2' : 'original';
    }
    return imageUrl(path, size);
}

function movieTitle(movie) {
    return movie.title || movie.name || movie.original_title || movie.original_name || '';
}

function titleScenePortrait() {
    return window.matchMedia && window.matchMedia('(max-width: 959px) and (orientation: portrait)').matches;
}

function sizeTitleScene(root) {
    var bar = document.querySelector('.navigation-bar');
    var bounds = bar && bar.getBoundingClientRect();
    var height = window.innerHeight;
    if (bounds && bounds.width > bounds.height && bounds.height && bounds.bottom >= height - 2) height = bounds.top;
    root.style.setProperty('--khv-title-viewport-height', height + 'px');
}

function titleSceneArt(module, movie, portrait) {
    var backdrop = artworkUrl(module, movie.backdrop_path, false);
    var poster = artworkUrl(module, movie.poster_path, true);
    return portrait ? poster || backdrop : backdrop || poster;
}

function titleSceneRelease(movie, locale) {
    var release = movie.release_date || movie.first_air_date || '';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(release)) return release;
    try {
        return new Intl.DateTimeFormat(locale, {
            day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
        }).format(new Date(release + 'T00:00:00Z'));
    } catch (error) {
        return release;
    }
}

function titleSceneStory(movie, classes) {
    classes = classes || {};
    var title = movieTitle(movie);
    var score = Number(movie.vote_average);
    var genre = Array.isArray(movie.genres) && movie.genres[0] && movie.genres[0].name;
    var age = Lampa.TMDB && typeof Lampa.TMDB.parsePG === 'function' && Lampa.TMDB.parsePG(movie);
    var story = element('div', 'khv-title-scene__story');
    var identity = element('div', 'khv-title-scene__identity');
    var headline = element('h2', 'khv-title-scene__title', title);
    var meta = element('div', 'khv-title-scene__meta');
    var overview = movie.overview ? element('p', 'khv-title-scene__overview' + (classes.overview || ''), movie.overview) : null;
    identity.appendChild(headline);
    story.appendChild(identity);
    [score > 0 && score <= 10 ? '★ ' + score.toFixed(1) : '', titleSceneRelease(movie, 'uk-UA'), genre, age]
        .filter(Boolean).forEach(function (value) { meta.appendChild(element('span', '', value)); });
    if (meta.childElementCount) story.appendChild(meta);
    if (overview) story.appendChild(overview);
    return {
        node: story,
        overview: overview,
        loadLogo: function () {
            mediaWordmark(movie, function (url) {
                if (!identity.isConnected) return;
                displayArt(identity, 'khv-title-scene__logo' + (classes.logo || ''), url, function () {
                    headline.hidden = true;
                }, title);
            });
        }
    };
}

function titleSceneDetails(movie, previous) {
    var details = { movie: movie, persons: movie.credits };
    if (!previous && Lampa.Activity && typeof Lampa.Activity.all === 'function') {
        var activities = Lampa.Activity.all();
        if (Array.isArray(activities)) previous = activities[activities.length - 2];
    }
    var component = previous && previous.component === 'full' && previous.activity && previous.activity.component;
    var props = component && component.props;
    var card = props && typeof props.get === 'function' && props.get('movie');
    var id = Number(movie.tmdb_id || movie.id);
    if (!card || !id || Number(card.tmdb_id || card.id) !== id) return details;
    if (movie.media_type && (previous.method === 'tv' || previous.method === 'movie') && movie.media_type !== previous.method) return details;
    // Use the previous card and credits for presentation only.
    return { movie: card, persons: props.get('persons') || card.credits, previous: previous };
}

function titleSceneFacts(movie, persons) {
    var series = movie.media_type === 'tv' || Boolean(movie.first_air_date || (movie.name && !movie.release_date));
    var minutes = Math.floor(Number(movie.runtime || (movie.episode_run_time || [])[0])) || 0;
    var runtime = minutes > 0 ? [Math.floor(minutes / 60) ? Math.floor(minutes / 60) + ' год' : '',
        minutes % 60 ? minutes % 60 + ' хв' : ''].filter(Boolean).join(' ') : '';
    var genres = (Array.isArray(movie.genres) ? movie.genres : []).map(function (genre) {
        return genre && genre.name;
    }).filter(Boolean).slice(0, 3).join(', ');
    var score = Number(movie.vote_average);
    var facts = element('dl', 'khv-title-facts khv-glass-panel');
    facts.setAttribute('aria-label', series ? 'Інформація про серіал' : 'Інформація про фільм');
    [
        ['Тип', series ? 'Серіал' : 'Фільм'],
        ['Випущено', titleSceneRelease(movie, 'uk-UA')],
        ['Тривалість', runtime],
        ['Жанри', genres],
        ['Рейтинг', score > 0 && score <= 10 ? score.toFixed(1) + ' / 10' : '']
    ].forEach(function (row) {
        if (!row[1]) return;
        var item = facts.appendChild(element('div'));
        item.appendChild(element('dt', '', row[0]));
        item.appendChild(element('dd', '', row[1]));
    });
    updateTitleSceneCast(facts, persons || movie.credits);
    return facts;
}

function updateTitleSceneCast(facts, persons) {
    if (!facts || !persons || !Array.isArray(persons.cast)) return;
    var names = persons.cast.slice(0, 4).map(function (actor) { return actor && actor.name; }).filter(Boolean).join(', ');
    if (!names) return;
    var row = facts.querySelector('[data-kinohab-fact="cast"]');
    if (!row) {
        row = facts.appendChild(element('div'));
        row.setAttribute('data-kinohab-fact', 'cast');
        row.appendChild(element('dt', '', 'У ролях'));
        row.appendChild(element('dd'));
    }
    row.querySelector('dd').textContent = names;
}

function displayArt(parent, className, url, onLoad, alt, onError, sampleColors) {
    if (!url) return;
    var image = element('img', className);
    image.alt = alt || '';
    image.onload = function () {
        if (!parent.isConnected) return;
        parent.appendChild(image);
        if (onLoad) onLoad(image);
    };
    if (sampleColors) image.crossOrigin = 'anonymous';
    if (onError || sampleColors) image.onerror = function () {
        if (image.hasAttribute('crossorigin')) {
            image.removeAttribute('crossorigin');
            image.src = url;
        } else if (onError) onError(image);
    };
    image.src = url;
}

var wordmarks = Object.create(null);

function mediaWordmark(card, display) {
    var id = Number(card.tmdb_id || card.id);
    if (!(id > 0) || (card.source && card.source !== 'tmdb' && !card.tmdb_id)) return;
    var type = card.media_type === 'movie' ? 'movie'
        : card.media_type === 'tv' || card.first_air_date || (card.name && !card.release_date) ? 'tv' : 'movie';
    var language = String(Lampa.Storage.field('tmdb_lang') || '').toLowerCase();
    var lang = /^[a-z]{2}(?:-[a-z]{2})?$/.test(language) ? language.slice(0, 2) : 'uk';
    var key = type + '/' + id;
    var cacheKey = key + ':' + lang;
    if (Object.prototype.hasOwnProperty.call(wordmarks, cacheKey)) {
        display(wordmarks[cacheKey]);
        return;
    }
    var api = Lampa.Api && Lampa.Api.sources && Lampa.Api.sources.tmdb;
    if (!api || typeof api.get !== 'function') return;
    var filter = { include_image_language: lang === 'en' ? 'en,null' : lang + ',en,null' };
    try {
        api.get(key + '/images', { filter: filter }, function (data) {
            var options = (data && Array.isArray(data.logos) ? data.logos : []).filter(function (item) {
                return item && Number(item.width) > Number(item.height) && imageUrl(item.file_path, 'w500');
            });
            var best = options.filter(function (item) { return item.iso_639_1 === lang; })[0]
                || options.filter(function (item) { return item.iso_639_1 === 'en'; })[0] || options[0];
            wordmarks[cacheKey] = best ? imageUrl(best.file_path, 'w500') : '';
            display(wordmarks[cacheKey]);
        }, function () {}, { life: 1440 });
    } catch (error) {
        // Keep the original title when a wordmark is unavailable.
    }
}

function button(className, title, activate, nativeHover) {
    var node = element('button', 'selector khv-button ' + className, title);
    node.type = 'button';
    bindSelectorAction(node, activate, nativeHover);
    return node;
}

function bindSelectorAction(node, activate, nativeHover) {
    // Layer binds native pointer/touch events to hover:enter on selectors.
    if (nativeHover) node.addEventListener('hover:enter', activate);
    else window.$(node).on('hover:enter.khv', activate);
    node.addEventListener('click', function (event) {
        if (!node.bind_events) activate(event);
    });
    function onKey(event) {
        if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
            event.preventDefault();
            event.stopPropagation();
            // Lampa's Keypad also activates on keyup. Handle it once on the focused element.
            if (event.type === 'keyup') activate(event);
        }
    }
    node.addEventListener('keydown', onKey);
    node.addEventListener('keyup', onKey);
}

function bindOverviewModal(overview, scope, owner) {
    var modal = Lampa.Modal;
    if (!overview || !modal || typeof modal.open !== 'function') return;
    var controller = Lampa.Controller;
    var navigator = window.Navigator;
    var live = true;

    function sync() {
        if (!live) return;
        var clipped = overview.clientHeight > 0 && overview.scrollHeight > overview.clientHeight + 1;
        if (overview.classList.contains('selector') === clipped) return;
        overview.classList.toggle('selector', clipped);
        overview.classList.toggle('khv-overview-trigger', clipped);
        if (clipped) {
            overview.setAttribute('role', 'button');
            overview.setAttribute('aria-haspopup', 'dialog');
            overview.tabIndex = 0;
            if (controller.enabled().name === owner && scope.closest('.activity--active')) {
                controller.collectionAppend([overview]);
            }
        } else {
            overview.removeAttribute('role');
            overview.removeAttribute('aria-haspopup');
            overview.removeAttribute('tabindex');
            if (document.activeElement === overview) overview.blur();
            if (navigator && typeof navigator.remove === 'function') {
                var focused = navigator.getFocusedElement() === overview;
                navigator.remove(overview);
                if (focused && controller.enabled().name === owner) controller.toggle(owner);
            }
        }
    }

    bindSelectorAction(overview, function () {
        if (!live || !overview.classList.contains('khv-overview-trigger') || !overview.clientHeight
            || !scope.closest('.activity--active') || (typeof modal.opened === 'function' && modal.opened())) return;
        var activity = Lampa.Activity.active();
        var restoreDomFocus = document.activeElement === overview;
        var content = window.$(element('p', 'khv-description-dialog', overview.textContent));

        function close() {
            modal.close();
            if (Lampa.Activity.active() !== activity) return;
            controller.toggle(owner);
            if (!live || !overview.classList.contains('selector') || !overview.clientHeight) return;
            controller.collectionAppend([overview]);
            controller.collectionFocus(overview, scope, true);
            if (restoreDomFocus) overview.focus({ preventScroll: true });
        }

        modal.open({
            title: 'Опис',
            html: content,
            size: 'medium',
            buttons_position: 'outside',
            buttons: [{ name: 'Закрити', onSelect: close }],
            onBack: close
        });
        var dialog = content[0].closest('.modal__content');
        if (dialog) {
            dialog.classList.add('khv-glass-panel');
            dialog.setAttribute('role', 'dialog');
            dialog.setAttribute('aria-label', 'Опис');
            dialog.setAttribute('aria-modal', 'true');
            var dismiss = dialog.querySelector('.modal__button');
            if (dismiss) {
                dismiss.setAttribute('role', 'button');
                dismiss.tabIndex = 0;
                dialog.addEventListener('keydown', function (event) {
                    if (event.key === 'Tab') {
                        event.preventDefault();
                        dismiss.focus();
                    }
                });
                function dismissWithKey(event) {
                    if (event.key !== 'Enter' && event.key !== ' ') return;
                    event.preventDefault();
                    event.stopPropagation();
                    // Lampa activates the focused selector on keyup.
                    if (event.type === 'keyup') close();
                }
                dismiss.addEventListener('keydown', dismissWithKey);
                dismiss.addEventListener('keyup', dismissWithKey);
            }
            if (restoreDomFocus) {
                dialog.tabIndex = -1;
                dialog.focus({ preventScroll: true });
            }
        }
    });

    var resize = window.ResizeObserver ? new window.ResizeObserver(sync) : null;
    if (resize) resize.observe(overview);
    window.addEventListener('resize', sync);
    var frame = window.requestAnimationFrame(sync);
    return function () {
        live = false;
        if (resize) resize.disconnect();
        window.removeEventListener('resize', sync);
        window.cancelAnimationFrame(frame);
        if (navigator && typeof navigator.remove === 'function') navigator.remove(overview);
    };
}

function activeView() {
    var object = Lampa.Activity.active();
    if (!object || !object.activity || typeof object.activity.render !== 'function') return null;
    var root = object.activity.render(true);
    if (root && !root.nodeType) root = root[0];
    if (!root || root.nodeType !== 1) return null;
    return { object: object, root: root, component: object.activity.component };
}

function protectScrollHeader(scroll, wrap, cover, isCatalog) {
    var body = scroll.querySelector('.scroll__body');
    var observer = body && window.MutationObserver ? new window.MutationObserver(reset) : null;
    function clearInset() {
        wrap.classList.remove('khv-header-inset');
        scroll.classList.remove('khv-header-inset');
        wrap.style.removeProperty('--khv-header-height');
    }
    function reset() {
        if (scroll.Scroll && scroll.Scroll.position() === 0 && wrap.classList.contains('khv-header-inset')) clearInset();
    }
    function focus(event) {
        if (!Lampa.Platform.screen('tv') || !isCatalog(event.target)) {
            if (cover.contains(event.target)) clearInset();
            return;
        }
        var head = document.querySelector('.head');
        if (!head) return;
        wrap.style.setProperty('--khv-header-height', Math.ceil(head.getBoundingClientRect().height) + 'px');
        wrap.classList.add('khv-header-inset');
        scroll.classList.add('khv-header-inset');
    }
    if (observer) observer.observe(body, { attributes: true, attributeFilter: ['style'] });
    scroll.addEventListener('scroll', reset);
    scroll.addEventListener('hover:focus', focus, true);
    return function () {
        if (observer) observer.disconnect();
        scroll.removeEventListener('scroll', reset);
        scroll.removeEventListener('hover:focus', focus, true);
        clearInset();
    };
}

function setting(id, title, type, fallback, values, description) {
    return { id: id, title: title, type: type, fallback: fallback, values: values, description: description };
}

function registerSettings(modules) {
    var api = Lampa.SettingsApi;
    var root = 'kinohub_vision';
    api.addComponent({ component: root, name: NAME, icon: ICON });

    function add(component, entry) {
        api.addParam({
            component: component,
            param: { name: PREFIX + entry.id, type: entry.type, default: entry.fallback, values: entry.values },
            field: { name: entry.title, description: entry.description }
        });
    }

    add(root, setting('enabled', 'Увімкнути KinoHub Vision', 'trigger', true, null, SLOGAN));
    modules.forEach(function (module, index) {
        var section = root + '_section_' + module.id;
        Lampa.Template.add('settings_' + section, '<div></div>');
        api.addParam({
            component: root,
            param: { name: section, type: 'button' },
            field: { name: module.title, description: module.description },
            onRender: function (item) {
                item.on('hover:enter.khv', function () {
                    // The settings controller finishes handling the current row first.
                    window.setTimeout(function () {
                        Lampa.Settings.create(section, {
                            onBack: function () { Lampa.Settings.create(root, { last_index: index + 1 }); }
                        });
                    }, 0);
                });
            }
        });
        add(section, setting(module.id, 'Увімкнути ' + module.title, 'trigger', true, null, module.description));
        module.settings.forEach(function (entry) { add(section, entry); });
    });
    add(root, setting('description_size', 'Розмір опису', 'select', 'larger', descriptionSizes,
        'Розмір тексту в картці та на сторінці перегляду.'));
}

function restrictedCatalog() {
    var policy = Lampa.ParentalControl;
    var value = policy && typeof policy.enabled === 'function' && policy.enabled();
    return value === true || value === 'true';
}

function nativeHome(view, beforeRows) {
    if (!view || view.object.component !== 'main') return null;
    if (restrictedCatalog()) return null;
    var main = view.component;
    // Modern LampaUa Main exposes its ordered rows and its vertical Scroll.
    if (!main || !Array.isArray(main.items) || !main.scroll
        || typeof main.emit !== 'function') return null;
    if (!main.items.length) {
        var body = beforeRows && typeof main.scroll.body === 'function' && main.scroll.body(true);
        return body && body.nodeType === 1 && view.root.contains(body) ? main : null;
    }
    var firstItem = main.items[0];
    var first = firstItem && typeof firstItem.render === 'function' && firstItem.render(true);
    return first && first.parentNode && view.root.contains(first) ? main : null;
}

function insertHomeRow(main, id, order, root, onFocus) {
    var controller = Lampa.Controller;
    var controllerName = PREFIX + id;
    var current = null;
    var registered = false;
    var row = {
        visionOrder: order,
        render: function () { return root; },
        destroy: function () { detach(true); },
        toggle: function () {
            var position = main.items.indexOf(row);
            if (position < 0) return;
            main.active = position;
            var hero = id === 'studios' && root.previousElementSibling;
            main.scroll.update(hero && hero.classList.contains('khv-hero') && Lampa.Platform.screen('tv') ? hero : root);
            registered = true;
            controller.add(controllerName, {
                link: row,
                toggle: function () {
                    controller.collectionSet(root);
                    var items = focusableItems();
                    controller.collectionFocus(items.indexOf(current) >= 0 ? current : items[0] || false, root);
                },
                left: function () { move(-1); },
                right: function () { move(1); },
                up: function () { moveVertical('up'); },
                down: function () { moveVertical('down'); },
                back: function () { main.emit('back'); }
            });
            controller.toggle(controllerName);
        }
    };

    function focusableItems() {
        return Array.prototype.filter.call(root.querySelectorAll('.selector:not([hidden])'), function (node) {
            return node.offsetWidth && node.offsetHeight;
        });
    }

    function move(delta) {
        var items = focusableItems();
        var index = items.indexOf(current);
        var next = items[index + delta];
        if (next) controller.collectionFocus(next, root);
        else if (delta < 0) main.emit('left');
    }

    function moveVertical(direction) {
        var position = main.items.indexOf(row);
        if (position < 0) return;
        main.active = position;
        main.emit(direction);
    }

    function focused(event) {
        if (!root.contains(event.target) || !event.target.matches('.khv-button.selector')) return;
        current = event.target;
        if (controller.own(row) || event.type === 'hover:enter') main.active = main.items.indexOf(row);
        if (onFocus) onFocus(current);
    }

    function detach(destroying) {
        var position = main.items.indexOf(row);
        if (position < 0) return;
        var owned = controller.own(row);
        var active = main.items[main.active];
        main.items.splice(position, 1);
        root.removeEventListener('hover:focus', focused, true);
        root.removeEventListener('hover:enter', focused, true);
        root.removeEventListener('focusin', focused);
        remove(root);
        var activeIndex = main.items.indexOf(active);
        main.active = activeIndex >= 0 ? activeIndex : Math.max(0, Math.min(position, main.items.length - 1));
        if (owned && !destroying && main.activity.is_started) {
            if (main.items[main.active]) main.items[main.active].toggle();
            else controller.toggle('head');
        }
        if (registered) controller.add(controllerName, {
            toggle: function () { controller.toggle('content', true); }
        });
    }

    var index = 0;
    while (index < main.items.length && main.items[index].visionOrder < order) index++;
    var active = main.items[main.active];
    var startAtTop = index === 0 && main.active === 0 && Lampa.Platform.screen('tv')
        && typeof main.scroll.position === 'function' && main.scroll.position() === 0;
    var next = main.items[index];
    var reference = (next || main.items[index - 1]).render(true);
    reference.parentNode.insertBefore(root, next ? reference : reference.nextSibling);
    main.items.splice(index, 0, row);
    if (active && !startAtTop) main.active = main.items.indexOf(active);
    // Lampa emits these events on the selector without bubbling.
    root.addEventListener('hover:focus', focused, true);
    root.addEventListener('hover:enter', focused, true);
    root.addEventListener('focusin', focused);
    Lampa.Layer.update(root);
    if (startAtTop && active && controller.own(active)) row.toggle();
    return detach;
}

function homeModule(definition) {
    var live = null;

    definition.sync = function (view) {
        if (live && (live.main.destroyed || restrictedCatalog())) definition.clear();
        if (!view || view.object.component !== 'main') {
            if (live && live.setVisible) live.setVisible(false);
            return;
        }
        var main = nativeHome(view, definition.beforeRows);
        if (!main) {
            definition.clear();
            return;
        }
        if (live && live.main === main) {
            if (live.setVisible) live.setVisible(true);
            if (live.update) live.update();
            return;
        }
        definition.clear();
        var instance = { main: main, stopped: false };
        live = instance;
        instance.cleanup = definition.mount(main, function () { return !instance.stopped; }, instance);
    };

    definition.clear = function () {
        if (!live) return;
        var instance = live;
        live = null;
        instance.stopped = true;
        if (instance.cleanup) instance.cleanup();
    };
    return definition;
}

var heroSources = {
    trends: { label: 'Сьогодні у тренді', title: 'title_trend_day', url: 'trending/movie/day' },
    continue: { label: 'Продовжити перегляд', title: 'title_continue' },
    recommended: { label: 'Рекомендуємо подивитись', title: 'title_recomend_watch' },
    cinema: { label: 'Дивіться у кінозалах', title: 'title_upcoming', url: 'movie/upcoming' },
    watching: { label: 'Зараз дивляться', title: 'title_now_watch', url: 'movie/now_playing' }
};

var heroCardCounts = { '6': 'За замовчуванням (6 карток)', '10': '10 карток', '15': '15 карток', '20': '20 карток' };

function heroModule() {
    var delays = {
        '5': '5 секунд · швидко', '8': '8 секунд · динамічно', '10': '10 секунд · помірно',
        '15': '15 секунд · типово', '20': '20 секунд · повільно', '30': '30 секунд · дуже повільно'
    };
    var previous = String(read('hero_delay', ''));
    if (['6', '9', '12'].indexOf(previous) >= 0) delays[previous] = previous + ' секунд';
    var labels = {};
    Object.keys(heroSources).forEach(function (name) { labels[name] = heroSources[name].label; });
    return homeModule({
        id: 'hero',
        title: 'Hero Slider',
        description: 'Карусель фільмів і серіалів із вибраної добірки.',
        beforeRows: true,
        settings: [
            setting('hero_source', 'Добірка для слайдера', 'select', 'trends', labels,
                'Порожню добірку тимчасово замінюють фільми з ряду «Сьогодні у тренді».'),
            setting('hero_count', 'Кількість карток', 'select', '6', heroCardCounts,
                'Якщо в добірці менше карток, слайдер покаже доступні.'),
            artworkQuality('hero'),
            setting('hero_monochrome', 'Монохромний режим', 'trigger', false, null, 'Колір повертається, коли слайдер у фокусі.'),
            setting('hero_auto', 'Автоматичне гортання', 'trigger', true),
            setting('hero_delay', 'Інтервал гортання', 'select', '15', delays)
        ],
        mount: function (main, alive, instance) {
            var first = main.items[0];
            var body = first ? first.render(true).parentNode : main.scroll.body(true);
            var scene = buildHero(main, body, instance, delays);
            var selection;
            var loader;
            function syncSource() {
                if (!alive() || main.destroyed) return;
                var next = choice('hero_source', heroSources, 'trends');
                if (selection !== next) {
                    if (loader) loader.clear();
                    selection = next;
                    loader = loadHeroSource(main, scene, next, alive);
                }
                loader.refresh();
            }
            syncSource();
            var observer = window.MutationObserver ? new window.MutationObserver(syncSource) : null;
            if (observer) observer.observe(body, { childList: true });
            var update = instance.update;
            instance.update = function () {
                syncSource();
                update();
            };
            return function () {
                if (observer) observer.disconnect();
                if (loader) loader.clear();
                scene.clear();
            };
        }
    });
}

function heroRow(main, source) {
    var title = Lampa.Lang.translate(source.title);
    function matches(data) {
        return data && (data.title === title || (source.url && data.url === source.url));
    }
    var visible = main.items.find(function (row) { return row && matches(row.data); });
    if (visible) return visible.data.results;
    if (!Array.isArray(main.loaded)) return null;
    for (var i = 0; i < main.loaded.length; i++) {
        var batch = main.loaded[i];
        var row = Array.isArray(batch) && batch.find(matches);
        if (row) return row.results;
    }
    return null;
}

function heroCardKey(card) {
    return card.source + '/' + card.media_type + '/' + card.id;
}

function heroCards(results, moviesOnly) {
    if (!Array.isArray(results)) return [];
    var seen = Object.create(null);
    var cards = [];
    results.some(function (item) {
        if (!item || !(Number(item.id) > 0) || item.adult || !movieTitle(item)) return false;
        var type = item.media_type || (item.first_air_date || item.number_of_seasons || (item.name && !item.title) ? 'tv' : 'movie');
        if (type !== 'movie' && (moviesOnly || type !== 'tv')) return false;
        if (!imageUrl(item.backdrop_path, 'w1280') && (moviesOnly || !imageUrl(item.poster_path, 'w500'))) return false;
        var card = Object.assign({}, item, { media_type: type, source: item.source || 'tmdb' });
        var key = heroCardKey(card);
        if (seen[key]) return false;
        seen[key] = true;
        cards.push(card);
        return cards.length === 20;
    });
    return cards;
}

function loadHeroSource(main, scene, name, alive) {
    var source = heroSources[name];
    var key = [
        main.object && main.object.source || Lampa.Storage.field('source'),
        Lampa.Storage.field('tmdb_lang'), Lampa.Storage.get('language', 'uk'), Lampa.Storage.field('tmdb_only_released')
    ].join('/');
    var cancelled = false;
    var fromHome;
    var started = false;
    var hasSelection = false;
    var timer;

    function valid() { return !cancelled && alive() && !main.destroyed; }

    function cacheName(kind) {
        return kind === 'trends' ? 'hero_cache' : 'hero_cache_' + kind;
    }
    function cached(kind) {
        if (!heroSources[kind].url) return [];
        var entry = read(cacheName(kind), null);
        var age = entry ? Date.now() - entry.savedAt : Infinity;
        return entry && entry.key === key && age >= 0 && age < 2 * 86400000
            ? heroCards(entry.items, kind === 'trends') : [];
    }
    function display(cards, kind, save) {
        if (kind === name) hasSelection = true;
        scene.replace(cards, heroSources[kind].label);
        if (save && heroSources[kind].url) {
            Lampa.Storage.set(PREFIX + cacheName(kind), { key: key, savedAt: Date.now(), items: cards }, true);
        }
    }

    function fallback() {
        if (hasSelection) return;
        if (name === 'trends') return scene.hideSkeleton();
        var home = heroCards(heroRow(main, heroSources.trends), true);
        var trends = home.length ? home : cached('trends');
        if (trends.length) return display(trends, 'trends', Boolean(home.length));
        askHeroSource('trends', function (results) {
            if (!valid() || hasSelection) return;
            var cards = heroCards(results, true);
            if (cards.length) display(cards, 'trends', true);
            else scene.hideSkeleton();
        });
    }

    function request() {
        if (!valid() || fromHome || started) return;
        started = true;
        window.clearTimeout(timer);
        askHeroSource(name, function (results) {
            if (!valid() || fromHome) return;
            var cards = heroCards(results, name === 'trends');
            if (cards.length) display(cards, name, true);
            else {
                fallback();
                timer = window.setTimeout(function () {
                    if (!valid()) return;
                    started = false;
                    if (main.activity.is_started) request();
                }, 60000);
            }
        });
    }

    var initial = cached(name);
    if (initial.length) display(initial, name, false);
    // Allow the native row to arrive first while keeping cold starts independent of the rest of Home.
    timer = window.setTimeout(request, 900);
    return {
        refresh: function () {
            if (!valid()) return;
            scene.attach();
            var row = heroRow(main, source);
            var cards = row && row !== fromHome ? heroCards(row, name === 'trends') : [];
            if (cards.length) {
                fromHome = row;
                window.clearTimeout(timer);
                display(cards, name, true);
            } else if (main.items.length) request();
        },
        clear: function () {
            cancelled = true;
            window.clearTimeout(timer);
        }
    };
}

function askHeroSource(name, done) {
    var source = heroSources[name];
    var empty = function () { done([]); };
    var results = function (data) { done(data && data.results); };
    try {
        if (name === 'continue' && Lampa.Favorite && typeof Lampa.Favorite.continues === 'function') {
            return done(Lampa.Favorite.continues('all'));
        }
        if (name === 'recommended' && Lampa.Recomends && typeof Lampa.Recomends.page === 'function') {
            return Lampa.Recomends.page({ media: 'all', page: 1 }, results, empty);
        }
        var api = Lampa.Api && Lampa.Api.sources && Lampa.Api.sources.tmdb;
        if (source.url && api && typeof api.get === 'function') {
            var url = source.url;
            if (name === 'watching' && Lampa.Storage.field('tmdb_only_released')) {
                // Match the TMDB home row's digital-release window.
                var now = Date.now();
                url = 'discover/movie?with_release_type=4|5|6&release_date.lte=' + heroDate(now)
                    + '&release_date.gte=' + heroDate(now - 90 * 86400000) + '&sort_by=popularity.desc';
            }
            return api.get(url, { page: 1 }, results, empty, { life: 30 });
        }
    } catch (error) {
        return empty();
    }
    empty();
}

function heroDate(time) {
    var date = new Date(time);
    return date.getFullYear() + '-' + ('0' + (date.getMonth() + 1)).slice(-2) + '-' + ('0' + date.getDate()).slice(-2);
}

function openHeroOnline(card) {
    if (restrictedCatalog() || (window.lampa_settings && window.lampa_settings.read_only)) return;
    var title = movieTitle(card);
    card.title = card.title || title;
    card.original_title = card.original_title || card.original_name || title;
    if (card.media_type === 'tv') {
        card.name = card.name || title;
        card.original_name = card.original_name || card.original_title;
    }

    // Use the same online entry point as the native context menu on a catalogue card.
    var manifests = Lampa.Manifest && Lampa.Manifest.plugins;
    var plugins = Array.isArray(manifests) ? manifests : [manifests];
    var online = plugins.filter(function (plugin) {
        return plugin && plugin.type === 'video' && typeof plugin.onContextLauch === 'function'
            && plugin.component && Lampa.Component.get(plugin.component);
    });
    var lampac = online.filter(function (plugin) { return plugin.component === 'LampaUaNg'; })[0]
        || online.filter(function (plugin) { return plugin.component === 'lampac'; })[0]
        || online.filter(function (plugin) {
            var component = Lampa.Component.get(plugin.component);
            return typeof component === 'function' && /\bchangeBalanser\b/.test(Function.prototype.toString.call(component));
        })[0];
    if (lampac) {
        lampac.onContextLauch(card);
    } else if (Lampa.Component.get('uakino_online')) {
        Lampa.Activity.push({ component: 'uakino_online', title: 'UAFresh', movie: card, page: 1, url: '' });
    } else if (Lampa.Noty) {
        Lampa.Noty.show('Плагін онлайну недоступний');
    }
}

function loadHeroImage(url, classes, done) {
    var image = element('img', classes);
    image.alt = '';
    image.onload = function () {
        function ready() { done(image); }
        if (typeof image.decode === 'function') image.decode().then(ready, ready);
        else ready();
    };
    image.onerror = function () { done(null); };
    image.src = url;
}

function heroCopy(card, wordmark) {
    var copy = element('div', 'khv-hero__copy-body');
    var title = copy.appendChild(element('h2', 'khv-hero__title agnative-hero__title'));
    title.appendChild(element('span', '', movieTitle(card)));
    if (wordmark) {
        title.classList.add('khv-hero__title--wordmark');
        title.appendChild(wordmark);
    }
    var meta = copy.appendChild(element('div', 'khv-hero__meta agnative-hero__year'));
    var score = Number(card.vote_average);
    var rating = meta.appendChild(element('span', 'khv-hero__rating kinohab-home-rating'));
    rating.hidden = !(score > 0 && score <= 10);
    if (!rating.hidden) {
        rating.textContent = '★ ' + score.toFixed(1).replace('.', ',');
        rating.setAttribute('aria-label', 'Рейтинг ' + score.toFixed(1) + ' з 10');
    }
    var date = String(card.release_date || card.first_air_date || '').slice(0, 4);
    meta.appendChild(element('span', 'khv-hero__year kinohab-home-year', date)).hidden = !/^\d{4}$/.test(date);
    var overview = typeof card.overview === 'string' ? card.overview.trim() : '';
    copy.appendChild(element('p', 'khv-hero__synopsis agnative-hero__overview', overview)).hidden = !overview;
    return copy;
}

function heroTransition(root, backdrop, copy, portrait, reducedMotion, onSlide) {
    var shown;
    var pending;
    var fade;
    var fadeTimer;
    var fadeDuration = 700;
    root.style.setProperty('--khv-hero-crossfade', fadeDuration + 'ms');

    function cancelPending() {
        if (pending) window.clearTimeout(pending.timer);
        pending = null;
    }

    function finish() {
        if (!fade) return;
        window.clearTimeout(fadeTimer);
        fade.anchor.onanimationend = null;
        remove(fade.oldImage);
        remove(fade.oldCopy);
        shown.image.classList.remove('khv-hero__image--fade');
        shown.copy.classList.remove('khv-hero__copy--fade');
        fade = null;
    }

    function advanceAfterFade() {
        finish();
        present();
    }

    function present() {
        if (!pending || pending.image === undefined || pending.wordmark === undefined) return;
        var animate = shown && !(reducedMotion && reducedMotion.matches);
        if (fade && animate) return;
        var next = pending;
        cancelPending();
        finish();

        var oldImage = shown && shown.image !== next.image ? shown.image : null;
        var oldCopy = shown && shown.copyKey !== next.copyKey ? shown.copy : null;
        if (!shown || oldCopy) {
            if (next.wordmark && next.wordmark.parentNode) next.wordmark = next.wordmark.cloneNode(false);
            next.copy = heroCopy(next.card, next.wordmark);
        } else next.copy = shown.copy;
        if (oldImage) oldImage.classList.remove('khv-hero__art', 'khv-hero__poster');
        if (animate && (oldImage || oldCopy)) {
            if (oldImage) next.image.classList.add('khv-hero__image--fade');
            if (oldCopy) {
                oldCopy.setAttribute('aria-hidden', 'true');
                oldCopy.classList.add('khv-hero__copy--outgoing');
                next.copy.classList.add('khv-hero__copy--fade');
            }
            fade = { anchor: oldImage ? next.image : next.copy, oldImage: oldImage, oldCopy: oldCopy };
            fade.anchor.onanimationend = advanceAfterFade;
            fadeTimer = window.setTimeout(advanceAfterFade, fadeDuration * 2);
        } else {
            remove(oldImage);
            remove(oldCopy);
        }
        if (!next.image.parentNode) backdrop.appendChild(next.image);
        if (!next.copy.parentNode) copy.insertBefore(next.copy, copy.firstChild);
        shown = next;
        onSlide(next.card, next.copy);
    }

    function show(card) {
        var landscape = artworkUrl('hero', card.backdrop_path, false);
        var poster = artworkUrl('hero', card.poster_path, true);
        var vertical = Boolean(poster && portrait && portrait.matches);
        var src = vertical ? poster : landscape || poster;
        var fallback = vertical ? landscape : poster;
        var artKey = src + '/' + vertical;
        var id = heroCardKey(card);
        var copyKey = JSON.stringify([id, movieTitle(card), card.vote_average, card.release_date, card.first_air_date, card.overview]);
        if (pending && pending.id === id && pending.artKey === artKey) {
            pending.card = card;
            pending.copyKey = copyKey;
            return;
        }
        var interrupted = Boolean(pending);
        cancelPending();
        if (shown && shown.artKey === artKey && shown.copyKey === copyKey) {
            if (shown.card !== card || interrupted) onSlide(card, shown.copy);
            shown.card = card;
            return;
        }
        var next = { id: id, artKey: artKey, copyKey: copyKey, card: card };
        pending = next;

        function wordmarkReady(image) {
            if (pending !== next || next.wordmark !== undefined) return;
            next.wordmark = image;
            present();
        }

        function imageReady(image) {
            if (pending !== next || next.image !== undefined) return;
            next.image = image || element('div', 'khv-hero__image khv-hero__image--placeholder');
            window.clearTimeout(next.timer);
            // A slow optional logo must not hold up a decoded frame or replace the title later.
            if (next.wordmark === undefined) next.timer = window.setTimeout(function () { wordmarkReady(null); }, 250);
            present();
        }

        function loadArt(url, usePoster) {
            var classes = 'khv-hero__image ' + (usePoster
                ? 'khv-hero__poster khv-hero__image--portrait' : 'khv-hero__art agnative-hero__bg');
            loadHeroImage(url, classes, function (image) {
                if (pending !== next || next.image !== undefined) return;
                if (!image && fallback && fallback !== url) loadArt(fallback, false);
                else imageReady(image);
            });
        }

        next.timer = window.setTimeout(function () { imageReady(null); }, 5000);
        if (shown && shown.artKey === artKey) imageReady(shown.image);
        else if (src) loadArt(src, vertical);
        else imageReady(null);

        if (shown && shown.id === id) wordmarkReady(shown.wordmark);
        else mediaWordmark(card, function (url) {
            if (pending !== next || next.wordmark !== undefined) return;
            if (url) loadHeroImage(url, 'khv-hero__wordmark agnative-hero__logo', wordmarkReady);
            else wordmarkReady(null);
        });
    }

    return {
        show: show,
        waiting: function () { return Boolean(pending); },
        clear: function () {
            cancelPending();
            finish();
        }
    };
}

function buildHero(main, container, instance, delays) {
    var collection = [];
    var limit;
    var items = [];
    var root = element('section', 'khv-hero');
    root.classList.toggle('khv-hero--before-rows', !main.items.length);
    root.setAttribute('aria-label', heroSources.trends.label);
    root.setAttribute('aria-busy', 'true');
    var backdrop = element('div', 'khv-hero__backdrop kinohab-home-art');
    backdrop.setAttribute('aria-hidden', 'true');
    var portrait = window.matchMedia ? window.matchMedia('(max-width: 640px) and (orientation: portrait)') : null;
    var reducedMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    var content = element('div', 'khv-hero__content agnative-hero__content');
    var story = element('div', 'khv-hero__story');
    var skeleton = element('div', 'khv-hero__skeleton');
    skeleton.setAttribute('aria-hidden', 'true');
    for (var line = 0; line < 4; line++) skeleton.appendChild(element('span'));
    story.appendChild(skeleton);
    var copy = story.appendChild(element('div', 'khv-hero__copy'));
    var transition = heroTransition(root, backdrop, copy, portrait, reducedMotion, commitSlide);
    var actions = element('div', 'khv-hero__actions kinohab-home-actions');
    var controls = element('div', 'khv-hero__controls kinohab-home-slides');
    var mobileKind = element('span', 'khv-hero__mobile-kind mobui-badge mobui-badge--big');
    var mobileRating = element('span', 'khv-hero__mobile-rating mobui-hero__rating');
    var requestedIndex = 0;
    var visibleIndex = -1;
    var visibleCard;
    var timer;
    var duration;
    var deadline;
    var remaining;
    var autoplay;
    var paused = false;
    var pointerOnControl = false;
    var usingKeys = false;
    var keyIdle;
    var touching = false;
    var startTouch = null;
    var play = button('khv-hero__play agnative-hero__play mobui-btn mobui-btn--white mobui-hero__watch', 'Дивитися', function () {
        openHeroOnline(selectedCard());
    });
    var details = button('khv-hero__info', '', function () {
        var card = selectedCard();
        Lampa.Activity.push({
            component: 'full', source: card.source, method: card.media_type, id: card.id,
            card: card, title: movieTitle(card), url: ''
        });
    });
    var bookmark = button('khv-hero__bookmark mobui-hero__book', '+', function () {
        Lampa.Favorite.toggle('book', selectedCard());
        syncBookmark();
    });
    var position = element('div', 'khv-hero__position agnative-hero__indicators');
    var pause = button('khv-hero__pause kinohab-home-pause mobui-hero__pause', '', function () {
        paused = !paused;
        updateTimer();
    });
    position.setAttribute('role', 'group');
    var mobileBadges = element('div', 'mobui-hero__badges');
    mobileBadges.appendChild(mobileKind);
    content.appendChild(mobileBadges);
    content.appendChild(mobileRating);
    actions.appendChild(play);
    var secondary = element('div', 'khv-hero__secondary kinohab-home-actions__secondary');
    if (Lampa.Favorite && typeof Lampa.Favorite.toggle === 'function' && typeof Lampa.Favorite.check === 'function') {
        secondary.appendChild(bookmark);
    }
    details.appendChild(element('span', 'khv-hero__info-icon', 'i'));
    secondary.appendChild(details);
    actions.appendChild(secondary);
    story.appendChild(actions);
    content.appendChild(story);
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', 'Гортання слайдів');
    controls.appendChild(pause);
    controls.appendChild(position);
    root.appendChild(backdrop);
    root.appendChild(content);
    root.appendChild(controls);
    controls.hidden = true;

    function makeDot(slide) {
        var dot = button('khv-hero__dot agnative-hero__indicator', '', function () { show(slide - requestedIndex); });
        var mark = element('span', 'khv-hero__mark kinohab-home-slide-track');
        mark.setAttribute('aria-hidden', 'true');
        mark.appendChild(element('span', 'kinohab-home-slide-fill'));
        dot.appendChild(mark);
        return position.appendChild(dot);
    }

    function revealDot(dot) {
        if (!dot || items.length <= 6 || position.scrollWidth <= position.clientWidth) return;
        var bounds = position.getBoundingClientRect();
        var box = dot.getBoundingClientRect();
        if (box.left < bounds.left) position.scrollLeft -= bounds.left - box.left;
        else if (box.right > bounds.right) position.scrollLeft += box.right - bounds.right;
    }

    position.addEventListener('hover:focus', function (event) { revealDot(event.target); }, true);

    function syncIndicators() {
        if (visibleIndex < 0) position.removeAttribute('aria-label');
        else position.setAttribute('aria-label', 'Слайд ' + (visibleIndex + 1) + ' з ' + items.length);
        Array.prototype.forEach.call(position.children, function (dot, item) {
            dot.classList.toggle('agnative-hero__indicator--active', item === visibleIndex);
            dot.setAttribute('aria-current', item === visibleIndex ? 'true' : 'false');
        });
        var focused = position.querySelector('.focus') || document.activeElement;
        revealDot(position.contains(focused) ? focused : position.children[visibleIndex]);
    }

    function replace(cards, label) {
        collection = cards;
        limit = choice('hero_count', heroCardCounts, '6');
        var next = collection.slice(0, Number(limit));
        var current = root.getAttribute('aria-label') === label && items[requestedIndex];
        var currentKey = current && heroCardKey(current);
        var nextIndex = currentKey ? next.findIndex(function (card) { return heroCardKey(card) === currentKey; }) : -1;
        var visibleKey = visibleCard && heroCardKey(visibleCard);
        visibleIndex = visibleKey ? next.findIndex(function (card) { return heroCardKey(card) === visibleKey; }) : -1;
        items = next;
        requestedIndex = Math.max(0, nextIndex);
        root.setAttribute('aria-label', label);
        var dots = items.length > 1 ? items.length : 0;
        var previousDots = position.children.length;
        while (position.children.length > dots) {
            position.lastElementChild.remove();
        }
        for (var slide = 0; slide < dots; slide++) {
            var dot = position.children[slide] || makeDot(slide);
            dot.setAttribute('aria-label', 'Слайд ' + (slide + 1) + ' — ' + movieTitle(items[slide]));
        }
        if (!root.parentNode) container.insertBefore(root, container.firstChild);
        controls.hidden = !visibleCard || dots === 0;
        controls.classList.toggle('khv-hero__controls--extended', dots > 6);
        if (dots !== previousDots && controller.enabled().name === PREFIX + 'hero') {
            var focused = root.querySelector('.focus');
            controller.collectionSet(root);
            controller.collectionFocus(focused || play, root);
        }
        syncIndicators();
        setVisible(onPage);
        attach();
        show(0);
        Lampa.Layer.update(root);
    }

    function show(delta) {
        if (!items.length) return;
        requestedIndex = (requestedIndex + delta + items.length) % items.length;
        updateArtwork();
        updateTimer(true);
    }

    function commitSlide(card, text) {
        var first = !visibleCard;
        visibleCard = card;
        visibleIndex = requestedIndex;
        var title = movieTitle(card);
        var rating = text.querySelector('.khv-hero__rating');
        mobileKind.textContent = card.media_type === 'tv' ? 'Серіал' : 'Фільм';
        mobileRating.textContent = rating.textContent;
        mobileRating.hidden = rating.hidden;
        play.setAttribute('aria-label', 'Дивитися онлайн — ' + title);
        details.setAttribute('aria-label', 'Інформація — ' + title);
        details.title = 'Інформація';
        if (first) {
            root.removeAttribute('aria-busy');
            skeleton.hidden = true;
            controls.hidden = items.length < 2;
            attach();
            Lampa.Layer.update(root);
            if (controller.enabled().name === PREFIX + 'hero' && !root.querySelector('.focus')) {
                controller.collectionSet(root);
                controller.collectionFocus(play, root);
            }
        }
        syncIndicators();
        syncBookmark();
        updateTimer(true);
    }

    function updateArtwork() {
        if (items.length) transition.show(items[requestedIndex]);
    }

    function selectedCard() {
        return Object.assign({ source: 'tmdb' }, visibleCard);
    }

    function syncBookmark() {
        if (!visibleCard || !bookmark.parentNode) return;
        var saved = Boolean(Lampa.Favorite.check(selectedCard()).book);
        var symbol = saved ? '✓' : '+';
        if (bookmark.textContent !== symbol) bookmark.textContent = symbol;
        bookmark.setAttribute('aria-pressed', String(saved));
        bookmark.setAttribute('aria-label', saved ? 'Прибрати із закладок' : 'Додати до закладок');
        bookmark.title = bookmark.getAttribute('aria-label');
    }

    function canAutoplay() {
        return items.length > 1 && enabled('hero_auto', true) && !(reducedMotion && reducedMotion.matches);
    }

    function canAdvance() {
        if (!onPage || paused || pointerOnControl || usingKeys || touching || document.hidden) return false;
        var activity = Lampa.Activity.active();
        if (!activity || !activity.activity || activity.activity.component !== main || !activity.activity.is_started) return false;
        var name = Lampa.Controller.enabled().name;
        var browse = name === 'content' || name === 'items_line' || name === 'head'
            || name === PREFIX + 'hero' || name === PREFIX + 'studios';
        if (!browse || !root.isConnected) return false;
        var rect = root.getBoundingClientRect();
        var clip = scroll && scroll.getBoundingClientRect();
        return rect.bottom > (clip ? Math.max(0, clip.top) : 0)
            && rect.top < (clip ? Math.min(window.innerHeight, clip.bottom) : window.innerHeight);
    }

    function pauseTimer() {
        if (timer === undefined) return;
        remaining = Math.max(0, deadline - Date.now());
        window.clearTimeout(timer);
        timer = undefined;
    }

    function resetProgress() {
        var dot = position.children[visibleIndex];
        if (!dot) return;
        var fill = dot.querySelector('.kinohab-home-slide-fill');
        fill.style.animationName = 'none';
        void fill.offsetWidth;
        fill.style.animationName = '';
    }

    function updateTimer(restart) {
        if (!enabled('hero_auto', true)) paused = false;
        var automatic = canAutoplay();
        pause.hidden = !automatic;
        var icon = paused ? '▶' : 'Ⅱ';
        if (pause.textContent !== icon) pause.textContent = icon;
        pause.setAttribute('aria-label', paused ? 'Відновити автогортання' : 'Призупинити автогортання');
        var delay = choice('hero_delay', delays, '15');
        var running = automatic && Boolean(visibleCard) && !transition.waiting() && canAdvance();
        if (delay !== duration || restart === true || automatic !== autoplay) {
            pauseTimer();
            duration = delay;
            remaining = Number(delay) * 1000;
            root.style.setProperty('--kinohab-hero-duration', delay + 's');
            resetProgress();
        }
        autoplay = automatic;
        root.setAttribute('data-khv-auto', String(automatic));
        root.setAttribute('data-khv-running', String(running));
        if (!running) pauseTimer();
        if (!running || timer !== undefined) return;
        deadline = Date.now() + remaining;
        timer = window.setTimeout(function () {
            timer = undefined;
            remaining = 0;
            if (canAutoplay() && canAdvance()) show(1);
            else updateTimer();
        }, remaining);
    }

    function hoverControl(event) {
        if (event.pointerType !== 'mouse') return;
        var target = event.type === 'pointerover' ? event.target : event.relatedTarget;
        var control = target && target.closest && target.closest('.khv-button');
        pointerOnControl = Boolean(control && control !== pause && root.contains(control));
        updateTimer();
    }
    root.addEventListener('pointerover', hoverControl);
    root.addEventListener('pointerout', hoverControl);
    function keyInteraction(event) {
        var target = event.target;
        if (!onPage || (Lampa.Controller.enabled().name !== PREFIX + 'hero'
            && !(target && target.nodeType && root.contains(target)))) return;
        usingKeys = true;
        window.clearTimeout(keyIdle);
        keyIdle = window.setTimeout(function () {
            usingKeys = false;
            updateTimer();
        }, 750);
        updateTimer();
    }
    window.addEventListener('keydown', keyInteraction, true);
    root.addEventListener('touchstart', function (event) {
        touching = true;
        var touch = event.touches[0];
        startTouch = event.touches.length === 1 && !controls.contains(event.target) && !event.target.closest('button') ? touch : null;
        updateTimer();
    }, { passive: true });
    root.addEventListener('touchcancel', function () {
        touching = false;
        startTouch = null;
        updateTimer();
    }, { passive: true });
    root.addEventListener('touchend', function (event) {
        var end = event.changedTouches[0];
        touching = event.touches.length > 0;
        if (startTouch && end && items.length > 1) {
            var x = end.clientX - startTouch.clientX;
            var y = end.clientY - startTouch.clientY;
            if (Math.abs(x) > 48 && Math.abs(x) > Math.abs(y) * 1.5) show(x < 0 ? 1 : -1);
        }
        startTouch = null;
        updateTimer();
    }, { passive: true });

    function syncMonochrome() {
        root.classList.toggle('khv-hero--monochrome', enabled('hero_monochrome', false));
    }

    var controller = Lampa.Controller;
    var controllerEvents = controller.listener;
    function syncFocus() {
        root.classList.toggle('khv-hero--focused', controller.enabled().name === PREFIX + 'hero');
        updateTimer();
    }

    instance.update = function () {
        if (collection.length && choice('hero_count', heroCardCounts, '6') !== limit) {
            replace(collection, root.getAttribute('aria-label'));
        }
        syncMonochrome();
        syncBookmark();
        updateArtwork();
        updateTimer();
    };
    if (portrait && portrait.addListener) portrait.addListener(updateArtwork);
    if (reducedMotion && reducedMotion.addListener) reducedMotion.addListener(updateTimer);
    var removeCss = addStyle('hero');
    var detach;
    var onPage = false;
    container.insertBefore(root, container.firstChild);
    var scroll = root.closest('.scroll');
    var wrap = root.closest('.wrap__content');
    var slide = root.closest('.activity');
    var clearInset;
    var rowObserver = window.MutationObserver ? new window.MutationObserver(syncFrame) : null;
    var resizeObserver = scroll && window.ResizeObserver ? new window.ResizeObserver(syncFrame) : null;
    var intersection = window.IntersectionObserver ? new window.IntersectionObserver(function () { updateTimer(); }) : null;
    var scrollBody = scroll && scroll.querySelector('.scroll__body');
    var scrollObserver = !intersection && scrollBody && window.MutationObserver ? new window.MutationObserver(updateTimer) : null;
    function syncFrame() {
        var rail = root.nextElementSibling;
        root.classList.toggle('khv-hero--with-studios', Boolean(rail && rail.classList.contains('khv-studios')));
        if (!portrait || !portrait.matches || !scroll || !document.body.classList.contains('khv-hero-home')) return;
        var padding = parseFloat(window.getComputedStyle(scroll.firstElementChild).paddingTop) || 0;
        var height = Math.max(0, scroll.clientHeight - padding);
        root.style.setProperty('--khv-mobile-stage', Math.ceil(height) + 'px');
    }
    function setVisible(active) {
        onPage = active;
        if (!scroll || !wrap) return;
        var visible = active && Boolean(root.parentNode);
        if (slide) slide.classList.toggle('khv-hero-opening', visible);
        scroll.classList.toggle('khv-hero-scroll', visible);
        wrap.classList.toggle('khv-hero-wrap', visible);
        document.body.classList.toggle('khv-hero-home', visible);
        if (visible) {
            if (!clearInset) clearInset = protectScrollHeader(scroll, wrap, root.parentNode, function (target) {
                return Boolean(target.closest('.items-line'));
            });
            syncFrame();
        } else if (clearInset) {
            clearInset();
            clearInset = null;
        }
        updateTimer();
    }
    function attach() {
        if (detach || !main.items.length) return;
        root.classList.remove('khv-hero--before-rows');
        if (!items.length) return;
        detach = insertHomeRow(main, 'hero', 10, root);
    }
    function hideSkeleton() {
        if (items.length) return;
        remove(root);
        setVisible(onPage);
    }
    instance.setVisible = setVisible;
    if (rowObserver) rowObserver.observe(container, { childList: true });
    if (resizeObserver) resizeObserver.observe(scroll);
    if (intersection) intersection.observe(root);
    if (scrollObserver) scrollObserver.observe(scrollBody, { attributes: true, attributeFilter: ['style'] });
    if (scroll) scroll.addEventListener('scroll', updateTimer, { passive: true });
    window.addEventListener('resize', syncFrame);
    window.addEventListener('resize', updateArtwork);
    window.addEventListener('resize', updateTimer);
    document.addEventListener('visibilitychange', updateTimer);
    syncFrame();
    var activity = Lampa.Activity.active();
    setVisible(Boolean(activity && activity.activity && activity.activity.component === main));
    syncMonochrome();
    syncFocus();
    if (controllerEvents) controllerEvents.follow('toggle', syncFocus);
    return {
        attach: attach,
        replace: replace,
        hideSkeleton: hideSkeleton,
        clear: function () {
            transition.clear();
            if (portrait && portrait.removeListener) portrait.removeListener(updateArtwork);
            if (reducedMotion && reducedMotion.removeListener) reducedMotion.removeListener(updateTimer);
            if (rowObserver) rowObserver.disconnect();
            if (resizeObserver) resizeObserver.disconnect();
            if (intersection) intersection.disconnect();
            if (scrollObserver) scrollObserver.disconnect();
            if (scroll) scroll.removeEventListener('scroll', updateTimer);
            window.removeEventListener('resize', syncFrame);
            window.removeEventListener('resize', updateArtwork);
            window.removeEventListener('resize', updateTimer);
            window.removeEventListener('keydown', keyInteraction, true);
            window.clearTimeout(keyIdle);
            document.removeEventListener('visibilitychange', updateTimer);
            if (controllerEvents) controllerEvents.remove('toggle', syncFocus);
            setVisible(false);
            window.clearTimeout(timer);
            if (detach) detach();
            else remove(root);
            removeCss();
        }
    };
}

function studiosModule() {
    var regions = { US: 'США', UA: 'Україна' };
    var brands = [
        { name: 'Netflix', provider: 8, logo: '/wwemzKWzjKYJFfCeiB57q3r4Bcm.png' },
        { name: 'Prime Video', provider: 9, logo: '/ifhbNuuVnlwYy5oXA5VIb2YR8AZ.png' },
        { name: 'Disney+', provider: 337, logo: '/1edZOYAfoyZyZ3rklNSiUpXX30Q.png' },
        { name: 'HBO Max', provider: 1899, logo: '/nmU0UMDJB3dRRQSTUqawzF2Od1a.png' },
        { name: 'Hulu', provider: 15, logo: '/pqUTCleNUiTLAVlelGxUgWn1ELh.png', scale: .8 },
        { name: 'Paramount+', provider: 2303, logo: '/fi83B1oztoS47xxcemFdPMhIzK.png' },
        { name: 'Apple TV+', provider: 350, logo: '/4KAy34EHvRM25Ih8wb82AuGU7zJ.png', scale: .75 },
        { name: 'Peacock', provider: 386, logo: '/gIAcGTjKKr0KOHL5s4O36roJ8p7.png' },
        { name: 'Starz', provider: 43, logo: '/qx3Y9LCaK4mq1ykFuDIfjshlo3U.png' },
        { name: 'AMC+', provider: 526, logo: '/hECpNxPnJowi91GQ1uAXevmk2g1.png' },
        { name: 'Discovery+', provider: 520, logo: '/iKvdFk5lpbvs4g0vd6yVUcV36i3.png' },
        { name: 'Crunchyroll', provider: 283, logo: '/qqyXcZlJQKlRmAD1TCKV7mGLQlt.png' }
    ];
    var name = 'kinohub_vision_studio';
    var removeCss;
    var activePage;

    function activity(brand, selection) {
        var type = selection.type === 'tv' ? 'tv' : 'movie';
        var region = regions[selection.region] ? selection.region : choice('studios_region', regions, 'UA');
        var filter = { with_watch_providers: brand.provider, watch_region: region };
        if (selection.genre) filter.with_genres = selection.genre;
        if (selection.year) filter[type === 'tv' ? 'first_air_date_year' : 'primary_release_year'] = selection.year;
        if (selection.sort === 'vote_average.desc') filter['vote_count.gte'] = 10;
        return {
            component: name,
            title: brand.name,
            source: 'tmdb',
            url: 'discover/' + type,
            page: 1,
            sort_by: selection.sort || 'popularity.desc',
            filter: filter,
            khvStudioId: brand.provider,
            khvStudioType: type,
            khvStudioGenre: selection.genre || '',
            khvStudioYear: selection.year || '',
            khvStudioFallback: selection.fallback === true
        };
    }

    var Native = Lampa.Component.get('category_full');
    if (Native) {
        Lampa.Component.add(name, function (object) {
            var brand = brands.filter(function (studio) { return studio.provider === Number(object.khvStudioId); })[0];
            if (!brand) return new Native(object);
            return createVisionStudioPage(Native, brand, object, function (selection) {
                return activity(brand, selection);
            });
        });
    }

    var rail = homeModule({
        mount: function (main) {
            var root = element('section', 'khv-studios');
            root.setAttribute('aria-label', 'Студії та платформи');
            var track = element('div', 'khv-studios__track');
            var prev = scrollButton('‹', 'Попередні студії та платформи', -1);
            var next = scrollButton('›', 'Наступні студії та платформи', 1);
            root.appendChild(prev);
            root.appendChild(track);
            root.appendChild(next);

            function scrollButton(symbol, label, direction) {
                var control = button('khv-studios__arrow', symbol, function () {
                    track.scrollLeft += direction * track.clientWidth * .84;
                });
                control.classList.remove('selector');
                control.setAttribute('aria-label', label);
                return control;
            }

            function updateArrows() {
                prev.disabled = track.scrollLeft <= 1;
                next.disabled = track.scrollWidth - track.clientWidth - track.scrollLeft <= 1;
            }

            brands.forEach(function (brand) {
                var tile = button('khv-studios__tile', '', function () {
                    var nextPage = activity(brand, {});
                    if (!Native) nextPage.component = 'category_full';
                    Lampa.Activity.push(nextPage);
                });
                tile.setAttribute('aria-label', brand.name);
                tile.style.setProperty('--khv-logo-scale', String(brand.scale || 1));
                tile.appendChild(element('span', 'khv-studios__name', brand.name));
                drawStudioLogo(tile, brand, 'khv-studios__logo');
                track.appendChild(tile);
            });
            var detach = insertHomeRow(main, 'studios', 20, root, function (tile) {
                var frame = track.getBoundingClientRect();
                var bounds = tile.getBoundingClientRect();
                if (bounds.left < frame.left) track.scrollLeft -= frame.left - bounds.left;
                if (bounds.right > frame.right) track.scrollLeft += bounds.right - frame.right;
            });
            track.addEventListener('scroll', updateArrows);
            var observer = window.ResizeObserver ? new window.ResizeObserver(updateArrows) : null;
            if (observer) observer.observe(track);
            window.addEventListener('resize', updateArrows);
            updateArrows();
            return function () {
                if (observer) observer.disconnect();
                window.removeEventListener('resize', updateArrows);
                detach();
            };
        }
    });

    return {
        id: 'studios',
        title: 'Studios',
        description: 'Стримінгові платформи з фільмами й серіалами TMDB.',
        settings: [setting('studios_region', 'Регіон каталогу TMDB', 'select', 'UA', regions,
            'Якщо каталог платформи в Україні порожній, відкриється каталог США.')],
        sync: function (view) {
            if (!removeCss) removeCss = addStyle('studios');
            rail.sync(view);
            var page = view && view.component && view.component.khvStudio;
            if (activePage && activePage !== page) activePage(false);
            activePage = page;
            if (activePage) activePage(true);
        },
        clear: function () {
            rail.clear();
            if (activePage) activePage(false);
            activePage = null;
            if (removeCss) removeCss();
            removeCss = null;
        }
    };
}

function drawStudioLogo(parent, brand, className) {
    var url = imageUrl(brand.logo, 'w500');
    var logo = element('img', className);
    logo.hidden = true;
    logo.alt = '';
    logo.addEventListener('load', function () {
        logo.hidden = false;
        parent.classList.add('khv-studio--logo');
    });
    parent.insertBefore(logo, parent.firstChild);
    if (url) logo.src = url;
}

function createVisionStudioPage(Native, brand, object, activity) {
    var nativeObject = Object.assign({}, object, { component: 'category_full' });
    var crunchyroll = brand.provider === 283 && crunchyrollCatalogSource();
    if (crunchyroll) nativeObject.source = crunchyroll;
    Object.defineProperty(nativeObject, 'page', {
        enumerable: true,
        get: function () { return object.page || 1; },
        set: function (page) { object.page = page; }
    });
    var component = new Native(nativeObject);
    if (!component || typeof component.use !== 'function') return component;
    if (crunchyroll) nativeObject.khvStudioAlive = function () { return !component.destroyed; };
    var type = object.khvStudioType;
    var selection = {
        type: type, genre: object.khvStudioGenre, year: object.khvStudioYear,
        sort: object.sort_by, region: object.filter && object.filter.watch_region,
        fallback: object.khvStudioFallback === true
    };
    var root;
    var heading;
    var controls;
    var random;
    var cancelRandom;
    var frame;
    var fallbackTimer;
    var visible = false;
    var returnControl;
    var keypad = Lampa.Keypad && Lampa.Keypad.listener;

    function active() {
        return !component.destroyed && Lampa.Activity.own(component);
    }

    function replace(patch) {
        Lampa.Activity.replace(activity(Object.assign({}, selection, patch)), true);
    }

    function refresh() {
        if (frame || !root) return;
        frame = window.requestAnimationFrame(function () {
            frame = 0;
            if (!active() || !root.isConnected || !Lampa.Layer) return;
            Lampa.Layer.update(root);
            Lampa.Layer.visible(root);
        });
    }

    function stopRandom() {
        if (cancelRandom) cancelRandom();
        cancelRandom = null;
        if (random) random.removeAttribute('aria-busy');
    }

    function onRandom() {
        if (cancelRandom || !active()) return;
        random.setAttribute('aria-busy', 'true');
        var handle = randomStudioCard(nativeObject, function (card) {
            stopRandom();
            if (!active()) return;
            Lampa.Activity.push({
                component: 'full', source: 'tmdb', url: '', id: card.id, method: type,
                card: card, title: movieTitle(card)
            });
        }, function (empty) {
            stopRandom();
            if (active() && Lampa.Noty) Lampa.Noty.show(empty ? 'За цими фільтрами нічого не знайдено' : 'Не вдалося завантажити випадкову назву');
        });
        if (random.hasAttribute('aria-busy')) cancelRandom = handle;
    }

    function nearestInRow(nodes, source) {
        var from = source.getBoundingClientRect();
        var center = from.left + from.width / 2;
        var distance = Infinity;
        var target;
        nodes.forEach(function (node) {
            if (!node.offsetWidth || !node.offsetHeight) return;
            var box = node.getBoundingClientRect();
            var offset = Math.abs(box.left + box.width / 2 - center);
            if (offset >= distance) return;
            distance = offset;
            target = node;
        });
        return target;
    }

    function navigate(event) {
        var up = event.code === 38 || event.code === 29460;
        var down = event.code === 40 || event.code === 29461;
        var controller = Lampa.Controller;
        var navigator = window.Navigator;
        var key = event.event;
        if ((!up && !down) || !visible || !key || !event.enabled || key.defaultPrevented
            || !active() || !controller.own(component) || !navigator) return;
        var focused = navigator.getFocusedElement();
        if (!focused) return;
        var fromToolbar = heading.contains(focused);
        var firstItem = component.items && component.items[0];
        var first = firstItem && firstItem.render(true);
        if (!first || !component.body.contains(first)) return;

        var target;
        if (down && fromToolbar) {
            var nativeTarget = navigator.canmove('down');
            if (nativeTarget && heading.contains(nativeTarget)) return;
            var firstRow = Array.prototype.filter.call(component.body.querySelectorAll('.card.selector'), function (card) {
                return card.offsetTop === first.offsetTop;
            });
            target = firstRow.indexOf(nativeTarget) >= 0 ? nativeTarget : nearestInRow(firstRow, focused);
        } else if (up && component.body.contains(focused) && focused.matches('.card.selector') && focused.offsetTop === first.offsetTop) {
            target = returnControl || nearestInRow(controls, focused);
        }

        // The native navigator ignores diagonal targets across the toolbar and grid.
        if (!target) return;
        controller.collectionAppend([target]);
        controller.collectionFocus(target, root, true);
        if (navigator.getFocusedElement() !== target) return;
        if (fromToolbar) returnControl = focused;
        key.preventDefault();
    }

    component.khvStudio = function (show) {
        if (!heading || visible === show) return;
        visible = show;
        root.classList.toggle('khv-studio-page', show);
        if (show) {
            component.body.parentNode.insertBefore(heading, component.body);
            if (!component.last) component.last = heading.querySelector('[aria-pressed="true"]');
            if (keypad) keypad.follow('keydown', navigate);
        } else {
            if (keypad) keypad.remove('keydown', navigate);
            returnControl = null;
            if (component.last && heading.contains(component.last)) component.last = null;
            stopRandom();
            remove(heading);
        }
        refresh();
    };

    component.use({
        onStart: refresh,
        onBuild: function (data) {
            refresh();
            if (data.results.length || selection.region !== 'UA' || selection.genre || selection.year) return;
            fallbackTimer = window.setTimeout(function () {
                if (active() && visible) replace({ region: 'US', fallback: true });
            }, 0);
        },
        onPause: stopRandom,
        onDestroy: function () {
            if (keypad) keypad.remove('keydown', navigate);
            stopRandom();
            window.cancelAnimationFrame(frame);
            window.clearTimeout(fallbackTimer);
        },
        onScroll: function () {
            if (visible && Lampa.Controller.own(component)) Lampa.Controller.collectionAppend(controls);
        },
        onCreate: function () {
            root = this.render(true);
            this.body.classList.add('khv-studio-grid');
            heading = element('div', 'khv-studio-heading');
            var identity = element('div', 'khv-studio-brand');
            heading.appendChild(identity);
            var brandBox = element('div', 'khv-studio-brand__name');
            brandBox.appendChild(element('strong', 'khv-studios__name', brand.name));
            identity.appendChild(brandBox);
            drawStudioLogo(brandBox, brand, 'khv-studio-heading__logo');

            var tabs = element('div', 'khv-studio-tabs');
            identity.appendChild(tabs);
            [['Фільми', 'movie'], ['Серіали', 'tv']].forEach(function (entry) {
                var tab = addControl(tabs, entry[0], function () {
                    if (entry[1] !== type) replace({ type: entry[1], genre: '', year: '', sort: '', region: '', fallback: false });
                });
                tab.setAttribute('aria-pressed', String(entry[1] === type));
            });

            var filters = element('div', 'khv-studio-filters');
            heading.appendChild(filters);
            random = addControl(filters, 'Випадковий', onRandom);
            random.classList.add('khv-studio-random');
            random.insertBefore(element('span', 'khv-studio-dice', '⚄'), random.firstChild);
            addPicker(filters, 'Жанри', studioGenres(type), 'genre');
            var years = [{ title: 'Усі роки', value: '' }];
            for (var year = new Date().getFullYear(); year >= 1948; year--) {
                years.push({ title: String(year), value: String(year) });
            }
            addPicker(filters, 'Роки', years, 'year');
            var date = type === 'tv' ? 'first_air_date' : 'primary_release_date';
            addPicker(filters, 'Сортування', [
                { title: 'Популярне', value: 'popularity.desc' },
                { title: 'За рейтингом', value: 'vote_average.desc' },
                { title: 'Найновіші', value: date + '.desc' },
                { title: 'Найстаріші', value: date + '.asc' }
            ], 'sort');
            if (selection.fallback) heading.appendChild(element('div', 'khv-studio-region', 'Каталог США'));
            controls = Array.prototype.slice.call(heading.querySelectorAll('.selector'));
            if (enabled('enabled', false) && enabled('studios', true)) component.khvStudio(true);
        }
    });

    function addControl(parent, title, activate) {
        var control = button('khv-studio-control', title, activate);
        window.$(control).on('hover:focus.khvStudio', function () {
            component.last = control;
            if (component.scroll.position() !== 0 || heading.getBoundingClientRect().top < component.scroll.render(true).getBoundingClientRect().top) {
                component.scroll.reset();
            }
        });
        parent.appendChild(control);
        return control;
    }

    function addPicker(parent, label, items, key) {
        var current = items.filter(function (item) { return item.value === selection[key]; })[0] || items[0];
        var control = addControl(parent, current.title, function () {
            Lampa.Select.show({
                title: label,
                items: items.map(function (item) {
                    return { title: item.title, value: item.value, selected: item.value === current.value };
                }),
                onSelect: function (item) {
                    Lampa.Select.close();
                    if (item.value === current.value) return Lampa.Controller.toggle('content');
                    var patch = {};
                    patch[key] = item.value;
                    replace(patch);
                },
                onBack: function () { Lampa.Controller.toggle('content'); }
            });
        });
        control.classList.add('khv-studio-picker');
        control.setAttribute('aria-label', label + ' — ' + current.title);
        control.setAttribute('aria-haspopup', 'listbox');
    }

    return component;
}

function crunchyrollCatalogSource() {
    var name = 'kinohub_vision_crunchyroll';
    var sources = Lampa.Api && Lampa.Api.sources;
    var tmdb = Lampa.TMDB;
    if (!sources || !tmdb || typeof tmdb.api !== 'function' || typeof tmdb.key !== 'function'
        || typeof Lampa.Reguest !== 'function') return '';
    if (sources[name]) return name;
    if (!Object.isExtensible(sources)) return '';

    // The general discover filter excludes anime. Keep the provider request scoped to Crunchyroll.
    Object.defineProperty(sources, name, {
        value: { list: function (state, complete, fail) {
            var type = state.khvStudioType === 'tv' ? 'tv' : 'movie';
            var params = Object.assign({}, state.filter, {
                api_key: tmdb.key(),
                language: Lampa.Storage.field('tmdb_lang') || 'uk',
                page: state.page || 1,
                sort_by: state.sort_by || 'popularity.desc',
                include_adult: false
            });
            if (Lampa.Storage.field('tmdb_only_released')) {
                params[type === 'tv' ? 'first_air_date.lte' : 'primary_release_date.lte'] = new Date().toISOString().slice(0, 10);
            }
            var query = Object.keys(params).map(function (key) {
                return encodeURIComponent(key) + '=' + encodeURIComponent(params[key]);
            }).join('&');
            var request = new Lampa.Reguest();
            function error() {
                if ((!state.khvStudioAlive || state.khvStudioAlive()) && fail) fail();
            }
            request.silent(tmdb.api('discover/' + type + '?' + query), function (data) {
                if (state.khvStudioAlive && !state.khvStudioAlive()) return;
                if (!data || !Array.isArray(data.results)) return error();
                data.results.forEach(function (card) { card.source = 'tmdb'; });
                complete(data);
            }, error, false, { cache: { life: 60 } });
        } }
    });
    return name;
}

function randomStudioCard(state, done, fail) {
    var cancelled = false;
    var request = Object.assign({}, state, { page: 1 });

    function pick(data) {
        if (cancelled) return;
        var items = (data.results || []).filter(function (item) { return item && item.id; });
        if (!items.length) fail(true);
        else done(items[Math.floor(Math.random() * items.length)]);
    }

    function error() {
        if (!cancelled) fail(false);
    }

    Lampa.Api.list(request, function (first) {
        if (cancelled) return;
        var pages = Math.max(1, Math.min(500, Number(first.total_pages) || 1));
        request.page = 1 + Math.floor(Math.random() * pages);
        if (request.page === 1 || !(first.results || []).length) pick(first);
        else Lampa.Api.list(request, pick, error);
    }, error);
    return function () { cancelled = true; };
}

function studioGenres(type) {
    var tmdb = Lampa.Api.sources && Lampa.Api.sources.tmdb;
    var genres = tmdb && tmdb.genres && tmdb.genres[type];
    return [{ title: 'Усі жанри', value: '' }].concat((genres || []).map(function (genre) {
        return { title: Lampa.Lang.translate(genre.title), value: String(genre.id) };
    }));
}

/*
 * Самодіагностика верстки картки.
 * Еталон ("стерильна" Lampa): низ ряду кнопок стоїть не нижче, ніж
 * (висота екрана - штатний нижній відступ шапки). Еталон рахується з власного CSS плагіна,
 * тому працює на будь-якій роздільній здатності. Якщо чужі блоки зсунули кнопки нижче,
 * вертикальні відступи стискаються покроково й лише настільки, наскільки потрібно.
 */
var movieFitCss = [
    '.khv-fit-gaps .full-start-new__right > *{margin-top:0!important;margin-bottom:.3em!important;}',
    '.khv-fit-gaps .khv-title-scene__meta{margin:.35em 0 .4em!important;}',
    '.khv-fit-gaps .khv-title-scene__overview{line-height:1.35!important;}',
    '.khv-fit-gaps .full-start-new__right > .full-start-new__buttons{margin-top:6px!important;margin-bottom:0!important;}',
    'body.khv-apple-movie .kinohab-movie-hero.khv-fit-buttons .full-start-new__buttons{min-height:0!important;}',
    'body.khv-apple-movie .kinohab-movie-hero.khv-fit-buttons .full-start-new__buttons .full-start__button{font-size:.86em!important;height:44px!important;min-height:0!important;margin-top:3px!important;margin-bottom:3px!important;padding-top:.3em!important;padding-bottom:.3em!important;}',
    'body.khv-apple-movie .kinohab-movie-hero.khv-fit-facts .kinohab-movie-hero__facts{display:none!important;}',
    'body.khv-apple-movie .kinohab-movie-hero.khv-fit-reorder .full-start-new__right > [data-khv-foreign]{order:20!important;}'
].join('\n');

function watchMovieFit(header) {
    var style = element('style');
    var classes = ['khv-fit-gaps', 'khv-fit-buttons', 'khv-fit-facts', 'khv-fit-reorder'];
    var touched = [];
    var timers = [];
    var frame = 0;
    var signature = '';
    var reported = '';
    var live = true;
    style.setAttribute('data-khv-style', 'movie-fit');
    style.textContent = movieFitCss;
    (document.head || document.documentElement).appendChild(style);

    function set(node, name, value) {
        if (!node) return;
        touched.push([node, name, node.style.getPropertyValue(name), node.style.getPropertyPriority(name)]);
        node.style.setProperty(name, value, 'important');
    }

    function reset() {
        while (touched.length) {
            var item = touched.pop();
            if (item[2]) item[0].style.setProperty(item[1], item[2], item[3]);
            else item[0].style.removeProperty(item[1]);
        }
        classes.forEach(function (name) { header.classList.remove(name); });
        Array.prototype.forEach.call(header.querySelectorAll('[data-khv-foreign]'), function (node) {
            node.removeAttribute('data-khv-foreign');
        });
    }

    function visibleButtons() {
        var rows = header.querySelectorAll('.full-start-new__buttons');
        for (var i = 0; i < rows.length; i++) {
            if (rows[i].offsetHeight) return rows[i];
        }
        return null;
    }

    function px(node, name) {
        return parseFloat(window.getComputedStyle(node)[name]) || 0;
    }

    function screenHeight() {
        var bar = document.querySelector('.navigation-bar');
        var box = bar && bar.getBoundingClientRect();
        var height = window.innerHeight;
        if (box && box.width > box.height && box.height && box.bottom >= height - 2) height = box.top;
        return height;
    }

    // Низ кнопок у координатах екрана так, ніби сторінку ще не прокручували.
    function buttonsBottom(buttons) {
        var scroll = header.closest('.scroll');
        var body = header.closest('.scroll__body');
        var origin = body ? body.getBoundingClientRect().top : header.getBoundingClientRect().top;
        var top = scroll ? Math.max(0, scroll.getBoundingClientRect().top) : 0;
        return buttons.getBoundingClientRect().bottom - origin + top;
    }

    function snapshot() {
        var buttons = visibleButtons();
        var column = header.querySelector('.full-start-new__right');
        if (!buttons || !column) return '';
        return [window.innerWidth, screenHeight(), Math.round(buttonsBottom(buttons)), buttons.offsetHeight,
            header.offsetHeight, column.offsetHeight, column.children.length].join(':');
    }

    function fit() {
        frame = 0;
        if (!live || !header.isConnected || !header.offsetHeight) return;
        if (snapshot() === signature) return;
        reset();
        var buttons = visibleButtons();
        var column = header.querySelector('.full-start-new__right');
        if (!buttons || !column) return;

        var scene = header.classList.contains('khv-title-scene');
        var story = column.querySelector('.khv-title-scene__story');
        var overview = column.querySelector('.khv-title-scene__overview, .kinohab-movie-hero__overview');
        var logo = column.querySelector('.khv-title-scene__logo, .kinohab-movie-hero__logo, .full-start-new__title img');
        var head = document.querySelector('.head');
        var inset = px(header, 'paddingBottom');
        var limit = screenHeight() - inset;
        var used = [];

        function overflow() { return Math.ceil(buttonsBottom(buttons) - limit); }
        var initial = overflow();

        // Порожнє місце під описом - перший і непомітний резерв.
        function shrinkStory() {
            if (story) set(story, 'min-height', Math.max(0, story.offsetHeight - overflow()) + 'px');
        }
        function gaps() {
            header.classList.add('khv-fit-gaps');
            if (scene) set(header, '--khv-title-actions-gap', '6px');
            shrinkStory();
        }
        // Піднімаємо весь блок, але не під верхню панель Lampa.
        function raise() {
            var current = px(header, 'paddingTop');
            var floor = (head ? head.offsetHeight : 48) + 8;
            var next = Math.max(Math.min(current, floor), current - overflow());
            if (scene) set(header, '--khv-title-top', next + 'px');
            set(header, 'padding-top', next + 'px');
        }
        function shrinkLogo() {
            if (!logo || !logo.offsetHeight) return;
            var height = Math.max(40, logo.offsetHeight - overflow()) + 'px';
            if (scene) set(header, '--khv-title-logo-height', height);
            set(logo, 'max-height', height);
            if (story) set(logo.parentNode, 'min-height', '0px');
            shrinkStory();
        }
        function lines(count) {
            return function () {
                if (!overview) return;
                set(overview, '-webkit-line-clamp', String(count));
                shrinkStory();
            };
        }
        function compactButtons() {
            header.classList.add('khv-fit-buttons');
            if (scene) set(header, '--khv-title-actions-height', '44px');
            shrinkStory();
        }
        function bottom() {
            var next = Math.min(inset, 8);
            set(header, 'padding-bottom', next + 'px');
            limit = screenHeight() - next;
        }
        // Бічна панель фактів може сама розтягувати шапку (режим без кадру).
        function facts() {
            if (!scene) header.classList.add('khv-fit-facts');
        }
        // Крайній випадок: чужі блоки переносяться під кнопки (лише візуально, DOM не змінюється).
        function reorder() {
            var found = false;
            Array.prototype.forEach.call(column.children, function (node) {
                if (/(^|\s)(khv-|kinohab-|full-start-new__)/.test(node.getAttribute('class') || '')) return;
                node.setAttribute('data-khv-foreign', '');
                found = true;
            });
            // Нативні рядки, які інший плагін знову зробив видимими.
            Array.prototype.forEach.call(column.querySelectorAll(
                ':scope > .full-start-new__head, :scope > .full-start-new__tagline, :scope > .full-start-new__rate-line, :scope > .full-start-new__details'
            ), function (node) {
                node.setAttribute('data-khv-foreign', '');
                found = true;
            });
            if (found) header.classList.add('khv-fit-reorder');
            shrinkStory();
        }

        // Порядок кроків: спочатку м'які (відступи, підйом, чужі блоки),
        // потім стискання логотипу/опису, і лише в кінці кнопки та низ.
        var steps = [
            ['story', shrinkStory],
            ['gaps', gaps],
            ['top', raise],
            ['reorder', reorder],
            ['logo', shrinkLogo],
            ['lines-2', lines(2)],
            ['buttons', compactButtons],
            ['facts', facts],
            ['lines-1', lines(1)],
            ['top-2', raise],
            ['bottom', bottom]
        ];
        function run() {
            for (var i = 0; i < steps.length && overflow() > 1; i++) {
                steps[i][1]();
                used.push(steps[i][0]);
            }
        }
        run();
        // Якщо спрацював reorder — перераховуємо з нього, щоб менше стискати власні елементи.
        if (header.classList.contains('khv-fit-reorder') && used.indexOf('reorder') > 2) {
            reset();
            limit = screenHeight() - inset;
            used = ['reorder'];
            reorder();
            run();
        }

        // Панель фактів прив'язана до еталонного положення кнопок - рухаємо її слідом.
        if (used.length && scene) {
            set(header, '--khv-title-facts-bottom',
                Math.round(buttons.getBoundingClientRect().top - header.getBoundingClientRect().top - px(buttons, 'marginTop')) + 'px');
        }

        var report = { shift: Math.max(0, initial), left: Math.max(0, overflow()), steps: used };
        var text = JSON.stringify(report);
        window.kinohubVisionFit = report;
        if (text !== reported && (used.length || reported)) console.log('KinoHub Vision fit', text);
        reported = text;
        signature = snapshot();
    }

    function queue() {
        if (!live || frame) return;
        frame = window.requestAnimationFrame(fit);
    }

    function force() {
        signature = '';
        queue();
    }

    var content = header.closest('.scroll__body') || header.parentNode;
    var mutations = window.MutationObserver ? new window.MutationObserver(queue) : null;
    if (mutations && content) mutations.observe(content, { childList: true, subtree: true, characterData: true });
    var sizes = window.ResizeObserver ? new window.ResizeObserver(queue) : null;
    if (sizes) {
        sizes.observe(header);
        var column = header.querySelector('.full-start-new__right');
        if (column) sizes.observe(column);
    }
    header.addEventListener('load', queue, true);
    window.addEventListener('resize', force);
    // Інші плагіни часто домальовують блоки із запізненням, інколи лише зміною стилів.
    [100, 500, 1200, 2500, 5000].forEach(function (delay) { timers.push(window.setTimeout(queue, delay)); });
    queue();

    return function () {
        live = false;
        if (frame) window.cancelAnimationFrame(frame);
        timers.forEach(function (timer) { window.clearTimeout(timer); });
        if (mutations) mutations.disconnect();
        if (sizes) sizes.disconnect();
        header.removeEventListener('load', queue, true);
        window.removeEventListener('resize', force);
        reset();
        remove(style);
    };
}

function movieModule() {
    var root;
    var scene;
    var removeCss;
    var watchHeader;
    var clearReactions;
    var clearFit;
    var syncMonochrome = monochromeMode('movie_monochrome', function (target) { return target.closest('.full-start-new'); });
    var wide = window.matchMedia('(min-width: 960px) and (min-height: 480px)');
    var tvLandscape = window.matchMedia('(min-width: 640px) and (orientation: landscape)');
    function resize() {
        if (root) sync(activeView());
    }
    if (wide.addListener) {
        wide.addListener(resize);
        tvLandscape.addListener(resize);
    }
    window.addEventListener('resize', resize);

    function stopFit() {
        if (clearFit) clearFit();
        clearFit = null;
    }

    function syncFit() {
        if (!scene || !scene.wide || !enabled('movie_autofit', true)) stopFit();
        else if (!clearFit) clearFit = watchMovieFit(scene.header);
    }

    function clearScene() {
        stopFit();
        if (!scene) return;
        scene.clear();
        scene = null;
    }

    function clear() {
        if (!root) return;
        syncMonochrome(null);
        clearScene();
        if (clearReactions) clearReactions();
        watchHeader = clearReactions = null;
        root.removeAttribute('data-khv-movie');
        removeCss();
        root = removeCss = null;
    }

    function sync(view) {
        if (!view || view.object.component !== 'full') {
            if (!root || !root.hasAttribute('data-khv-title-exit')) clear();
            return;
        }
        if (root !== view.root) {
            clear();
            root = view.root;
            removeCss = addStyle('movie');
        }
        root.setAttribute('data-khv-movie', 'feature');
        syncMonochrome(root);
        var header = root.querySelector('.full-start-new');
        if (watchHeader !== header) {
            if (clearReactions) clearReactions();
            watchHeader = header;
            clearReactions = watchMovieReactions(header);
        }
        var component = view.component;
        var props = component && component.props;
        var movie = props && typeof props.get === 'function' && props.get('movie') || view.object.card || {};
        if (!header || !movieTitle(movie)) {
            clearScene();
            return;
        }
        var portrait = titleScenePortrait();
        var art = enabled('movie_backdrop', true) ? titleSceneArt('movie', movie, portrait) : '';
        var persons = props && typeof props.get === 'function' && props.get('persons');
        var tv = tvLandscape.matches && Lampa.Platform && typeof Lampa.Platform.tv === 'function' && Lampa.Platform.tv();
        var cinematic = Boolean(art || wide.matches || tv);
        if (scene && scene.header === header && scene.movie === movie && scene.art === art
            && scene.wide === cinematic && scene.portrait === portrait) {
            if (art) sizeTitleScene(header);
            syncFit();
            return;
        }
        clearScene();
        scene = cinematic
            ? mountAppleMovie(header, movie, persons, art, component, portrait)
            : mountMobileMovie(header, movie);
        if (scene) {
            scene.wide = cinematic;
            scene.portrait = portrait;
        }
        syncFit();
    }

    return {
        id: 'movie',
        title: 'Movie Details',
        description: 'Оформлення картки фільму або серіалу зі штатними діями та трейлером.',
        settings: [
            setting('movie_backdrop', 'Кадр на тлі', 'trigger', true),
            setting('movie_autofit', 'Автопідгонка висоти', 'trigger', true, null,
                'Стискає відступи, якщо інші плагіни зсунули кнопки за межі екрана.'),
            artworkQuality('movie'),
            setting('movie_monochrome', 'Монохромний режим', 'trigger', false, null,
                'Зображення повертають колір, коли картка у фокусі.')
        ],
        sync: sync,
        clear: clear
    };
}

function watchMovieReactions(header) {
    var reactions = header && header.querySelector('.full-start-new__reactions');
    if (!reactions) return null;
    function update() {
        var text = reactions.textContent.trim();
        reactions.classList.toggle('khv-reactions-empty', !reactions.querySelector('.reaction')
            && (!text || text === Lampa.Lang.translate('reactions_none')));
    }
    var observer = window.MutationObserver ? new window.MutationObserver(update) : null;
    if (observer) observer.observe(reactions, { childList: true, subtree: true, characterData: true });
    update();
    return function () {
        if (observer) observer.disconnect();
        reactions.classList.remove('khv-reactions-empty');
    };
}

function mountMobileMovie(header, movie) {
    var scroll = header.closest('.scroll');
    if (scroll) scroll.classList.add('khv-fluid-movie-scroll');
    header.classList.add('khv-movie--mobile');
    document.body.classList.add('khv-fluid-movie');
    return {
        header: header, movie: movie, art: '',
        clear: function () {
            document.body.classList.remove('khv-fluid-movie');
            if (scroll) scroll.classList.remove('khv-fluid-movie-scroll');
            header.classList.remove('khv-movie--mobile');
        }
    };
}

function mountAppleMovie(header, movie, persons, artUrl, component, portrait) {
    var adapter = createAppleMovieHero(window, {
        enabled: function () { return true; },
        preferences: function () { return { align: 'bottom', height: 'screen', logo: 'lg', shade: 'medium' }; },
        language: function () { return 'uk'; },
        backdrop: function () { return artUrl; },
        logo: mediaWordmark,
        alignTitle: Boolean(artUrl)
    });
    adapter.enhance(header, movie, persons);
    if (!header.classList.contains('kinohab-movie-hero')) return null;
    if (artUrl) sizeTitleScene(header);
    var restoreDescription = movie.adult || portrait ? null : omitNativeDescription(component, header);
    var wrap = header.closest('.wrap__content');
    var frame = header.closest('.scroll');
    var clearInset = wrap && frame && protectScrollHeader(frame, wrap, header, function (target) {
        return !header.contains(target);
    });
    if (wrap) wrap.classList.add('khv-movie-wrap');
    if (frame && artUrl && portrait) frame.classList.add('khv-title-movie-scroll');
    document.body.classList.add('khv-apple-movie', 'kinohab-movie-page');
    return {
        header: header, movie: movie, art: artUrl,
        clear: function () {
            document.body.classList.remove('khv-apple-movie', 'kinohab-movie-page');
            if (clearInset) clearInset();
            if (wrap) wrap.classList.remove('khv-movie-wrap');
            if (frame) frame.classList.remove('khv-title-movie-scroll');
            header.style.removeProperty('--khv-title-viewport-height');
            adapter.clear();
            if (restoreDescription) restoreDescription();
        }
    };
}

function omitNativeDescription(component, header) {
    if (!component || !Array.isArray(component.rows) || !Array.isArray(component.items)) return null;
    var rows = component.rows;
    var items = component.items;
    var index = rows.findIndex(function (row) { return (Array.isArray(row) ? row[0] : row) === 'description'; });
    var item = items[index];
    var node = item && typeof item.render === 'function' && item.render(true);
    if (!node || !node.querySelector || !node.querySelector('.full-descr') || node.parentNode !== header.parentNode) return null;

    var definition = rows[index];
    var parent = node.parentNode;
    var current = items[component.active];
    rows.splice(index, 1);
    items.splice(index, 1);
    remove(node);
    var next = current === item ? (items[index] || items[index - 1]) : current;
    if (next) component.active = items.indexOf(next);
    if (current === item && Lampa.Controller.enabled().name === 'full_descr' && next) next.toggle();

    return function () {
        if (component.destroyed || component.rows !== rows || component.items !== items) {
            item.destroy();
            return;
        }
        var current = items[component.active];
        var next = items[index];
        rows.splice(index, 0, definition);
        items.splice(index, 0, item);
        var reference = next ? next.render(true) : null;
        parent.insertBefore(node, reference && reference.parentNode === parent ? reference : null);
        if (current) component.active = items.indexOf(current);
    };
}

function watchMovieTitleAddons(column) {
    var overlay = element('aside', 'khv-movie__title-addons');
    var moved = [];
    var actions = '.selector, a[href], button, input, select, textarea, [role="button"], [tabindex], [contenteditable]';

    function update() {
        moved = moved.filter(function (entry) {
            if (entry.node.parentNode === overlay) return true;
            remove(entry.marker);
            return false;
        });
        var children = Array.prototype.slice.call(column.children);
        var title = children.indexOf(column.querySelector('.full-start-new__title'));
        var boundary = children.indexOf(column.querySelector('.full-start-new__tagline, .full-start-new__rate-line'));
        children.forEach(function (node, index) {
            // The native builder drops the tagline when it is empty, leaving the rating row as the boundary.
            var inTitleSlot = title >= 0 && index > title && index < boundary;
            if (!node.classList.contains('original_title') && (!inTitleSlot || !node.matches('div, p, span, dl, ul, ol')
                || node.matches(actions) || node.querySelector(actions))) return;
            var marker = document.createComment('KinoHub Vision title add-on');
            column.insertBefore(marker, node);
            overlay.appendChild(node);
            moved.push({ node: node, marker: marker });
        });
        if (!moved.length) remove(overlay);
        else if (overlay.parentNode !== column) column.appendChild(overlay);
    }

    var observer = window.MutationObserver ? new window.MutationObserver(update) : null;
    if (observer) {
        observer.observe(column, { childList: true });
        observer.observe(overlay, { childList: true });
    }
    update();
    return function () {
        if (observer) observer.disconnect();
        moved.forEach(function (entry) {
            if (entry.node.parentNode === overlay && entry.marker.parentNode === column) {
                column.replaceChild(entry.node, entry.marker);
            } else remove(entry.marker);
        });
        remove(overlay);
    };
}

/* Apple TV movie presentation */
function createAppleMovieHero(win, options) {
  var tracked = [];
  function restore(entry) {
    entry.live = false;
    (entry.cleanups || []).forEach(function (cleanup) { cleanup(); });
    entry.nodes.forEach(function (node) { node.remove(); });
    if(entry.scroll)entry.scroll.classList.remove('kinohab-movie-scroll');
    if(entry.content)entry.content.classList.remove('kinohab-movie-content');
    ['align','height','logo','shade'].forEach(function(key){entry.header.removeAttribute('data-kinohab-movie-'+key)});
    entry.header.classList.remove('kinohab-movie-hero', 'kinohab-movie-hero--art', 'kinohab-movie-hero--logo',
      'khv-movie--no-backdrop', 'khv-title-scene');
  }
  function enhance(root, movie, persons) {
    if (!root || !movie || !options.enabled()) return;
    var headers = root.matches && root.matches('.full-start-new') ? [root] : root.querySelectorAll('.full-start-new');
    for (var i = 0; i < headers.length; i++) decorate(headers[i], movie, persons);
  }
  function applyPreferences(header){var prefs=options.preferences?options.preferences():{};['align','height','logo','shade'].forEach(function(key){header.setAttribute('data-kinohab-movie-'+key,prefs[key]||({align:'top',height:'screen',logo:'md',shade:'medium'})[key]);});}
  function decorate(header, movie, persons) {
    applyPreferences(header);
    if (header.classList.contains('kinohab-movie-hero')) {
      updateTitleSceneCast(header.querySelector('.kinohab-movie-hero__facts'), persons);
      return;
    }
    var body = header.querySelector('.full-start-new__right');
    var buttons = header.querySelector('.full-start-new__buttons');
    var title = header.querySelector('.full-start-new__title');
    if (!body || !buttons || !title) return;
    header.classList.add('kinohab-movie-hero');
    tracked = tracked.filter(function (entry) { if (!entry.header.isConnected) restore(entry); return entry.live; });
    var entry = { header: header, nodes: [], live: true, cleanups: [] };
    tracked.push(entry);
    entry.scroll=header.closest('.scroll');if(entry.scroll)entry.scroll.classList.add('kinohab-movie-scroll');
    entry.content=header.parentElement;if(entry.content)entry.content.classList.add('kinohab-movie-content');
    function add(node, parent, before) { parent.insertBefore(node, before || null); entry.nodes.push(node); }
    var story = options.alignTitle && titleSceneStory(movie, {
      overview: ' kinohab-movie-hero__overview', logo: ' kinohab-movie-hero__logo'
    });
    if (story) {
      header.classList.add('khv-title-scene');
      add(story.node, body, buttons);
      story.loadLogo();
      entry.cleanups.push(watchMovieTitleAddons(body));
    }
    var art = win.document.createElement('div');
    art.className = 'kinohab-movie-hero__art' + (story ? ' khv-title-scene__art' : '');
    art.setAttribute('aria-hidden', 'true');
    add(art, header, header.firstChild);
    var imageUrl = options.backdrop(movie);
    if (imageUrl) {
      var image = win.document.createElement('img');
      image.alt = '';
      if (story) image.className = 'khv-title-scene__image';
      image.onload = function () { if (entry.live && options.enabled()) header.classList.add('kinohab-movie-hero--art'); };
      image.onerror = function () {
        image.remove();
        if (entry.live) header.classList.add('khv-movie--no-backdrop');
      };
      image.src = imageUrl;
      art.appendChild(image);
    } else header.classList.add('khv-movie--no-backdrop');
    if (movie.overview) {
      var overview = story ? story.overview : element('p', 'kinohab-movie-hero__overview', movie.overview);
      if (!story) add(overview, body, buttons);
      var unbindOverview = bindOverviewModal(overview, header, 'full_start');
      if (unbindOverview) entry.cleanups.push(unbindOverview);
    }
    if (!story) {
      var meta = win.document.createElement('div');
      meta.className = 'kinohab-movie-hero__meta';
      var age = header.querySelector('.full-start__pg:not(.hide)');
      var summary = [Number(movie.vote_average) > 0 ? '★ ' + Number(movie.vote_average).toFixed(1) : '',
        titleSceneRelease(movie, 'uk-UA'), (movie.genres || []).slice(0, 1).map(function (genre) { return genre.name; }).join(''), age ? age.textContent : ''];
      summary.filter(Boolean).forEach(function (value) {
        var part = win.document.createElement('span'); part.textContent = value; meta.appendChild(part);
      });
      add(meta, body, buttons);
    }
    var facts = titleSceneFacts(movie, persons);
    facts.classList.add('kinohab-movie-hero__facts');
    add(facts, header);
    if (story || title.querySelector('img') || !movie.id || !options.logo) return;
    options.logo(movie, function (url) {
      if (!url || !entry.live || !options.enabled()) return;
      var logo = win.document.createElement('img');
      logo.className = 'kinohab-movie-hero__logo';
      logo.alt = movie.title || movie.name || title.textContent;
      logo.onload = function () {
        if (!entry.live || !options.enabled()) return;
        add(logo, body, title);
        header.classList.add('kinohab-movie-hero--logo');
      };
      logo.src = url;
    });
  }
  function clear() {
    tracked.forEach(restore);
    tracked = [];
  }
  return { enhance: enhance, clear: clear };
}

function onlineViewKind(view) {
    var object = view && view.object;
    if (!object || !object.movie || !movieTitle(object.movie)) return '';
    if (object.component === 'uakino_online') return 'uaf';
    var component = view.component;
    return object.component === 'lampac' || (component && typeof component.changeBalanser === 'function') ? 'lampac' : '';
}

function onlineModule() {
    var layouts = { rows: 'Список', cards: 'Плитки' };
    var root;
    var removeCss;
    var scene;
    var syncMonochrome = monochromeMode('online_monochrome', function (target) {
        var surface = target.closest('.khv-online__scene, .online-prestige--full, .uakino-online__item');
        if (surface) return surface;
        var body = target.closest('.uakino-online__body');
        return body && body.querySelector('.uakino-online__head');
    });

    function clear() {
        if (!root) return;
        syncMonochrome(null);
        if (scene) scene.clear();
        root.removeAttribute('data-khv-online');
        root.removeAttribute('data-khv-series');
        root.classList.remove('khv-online--reversed', 'khv-online--single-result');
        root.removeAttribute('data-khv-online-scene');
        root.style.removeProperty('--khv-title-viewport-height');
        document.body.classList.remove('khv-reference-online', 'khv-online-fullscreen');
        removeCss();
        root = removeCss = scene = null;
    }

    function sizeScene() {
        if (root && root.hasAttribute('data-khv-online-scene')) sizeTitleScene(root);
    }

    function syncScene() {
        var fullscreen = enabled('online_fullscreen', true);
        if (root.hasAttribute('data-khv-online-scene') === fullscreen) return;
        document.body.classList.toggle('khv-online-fullscreen', fullscreen);
        if (fullscreen) {
            root.setAttribute('data-khv-online-scene', 'full');
            sizeScene();
        } else {
            root.removeAttribute('data-khv-online-scene');
            root.style.removeProperty('--khv-title-viewport-height');
        }
    }

    window.addEventListener('resize', function () {
        sizeScene();
        if (scene) scene.updateArt();
    });

    function sync(view) {
        var kind = onlineViewKind(view);
        if (!kind) {
            if (!root || !root.hasAttribute('data-khv-title-exit')) clear();
            return;
        }
        if (root !== view.root) {
            clear();
            root = view.root;
            root.setAttribute('data-khv-online', choice('online_layout', layouts, 'cards'));
            removeCss = addStyle('online');
            document.body.classList.add('khv-reference-online');
            syncScene();
            var movie = view.object.movie;
            var appearance = titleSceneDetails(movie);
            scene = kind === 'uaf' ? mountUafScene(root, movie, appearance)
                : mountLampacScene(root, movie, view.component, appearance);
        } else {
            root.setAttribute('data-khv-online', choice('online_layout', layouts, 'cards'));
            syncScene();
        }
        scene.updateArt();
        syncMonochrome(root);
    }

    return {
        id: 'online',
        title: 'Online Details',
        description: 'Оформлення вибору джерел, сезонів, озвучок та серій у Lampac і UAFresh.',
        settings: [
            artworkQuality('online'),
            setting('online_layout', 'Епізоди й озвучки', 'select', 'cards', layouts),
            setting('online_fullscreen', 'Повноекранна обкладинка', 'trigger', true, null,
                'Кадр на весь екран. Дії та фільтри розміщені біля низу обкладинки.'),
            setting('online_monochrome', 'Монохромний режим', 'trigger', false, null,
                'Обкладинка або кадр епізоду повертає колір у фокусі.')
        ],
        sync: sync,
        clear: clear
    };
}

function mountUafScene(root, movie, appearance) {
    var head;
    var scene;
    var title;
    var image;
    var url;
    var loading;
    var askedWordmark = false;
    var backdrop;
    var backdropUrl;
    var story;
    var facts;
    var unbindOverview;
    var live = true;

    function unwrap() {
        if (!scene) return;
        if (unbindOverview) unbindOverview();
        if (story) remove(story.node);
        remove(facts);
        story = facts = null;
        unbindOverview = null;
        if (backdrop) backdrop.classList.remove('khv-title-scene__art');
        if (scene.parentNode) {
            while (scene.firstChild) scene.parentNode.insertBefore(scene.firstChild, scene);
            remove(scene);
        }
        scene = null;
    }

    function restore() {
        unwrap();
        if (head) head.classList.remove('khv-uaf-cover');
        if (title) title.classList.remove('khv-online__title--wordmark');
        remove(image);
        image = loading = null;
        if (backdrop) {
            backdrop.style.removeProperty('--khv-adapted-cover');
            backdrop.style.removeProperty('--khv-title-preview-art');
            backdrop.classList.remove('khv-online--art', 'khv-title-scene__art');
        }
        backdrop = backdropUrl = null;
    }

    function updateArt() {
        var target = head && head.querySelector('.uakino-online__hero-bg');
        var full = root.hasAttribute('data-khv-online-scene');
        if (target) target.classList.toggle('khv-title-scene__art', full);
        var next = full ? titleSceneArt('online', appearance.movie, titleScenePortrait())
            : artworkUrl('online', movie.backdrop_path, false);
        if (!target || !next || (backdrop === target && backdropUrl === next)) return;
        backdrop = target;
        backdropUrl = next;
        var probe = new window.Image();
        probe.onload = function () {
            if (!live || backdrop !== target || backdropUrl !== next) return;
            target.style.setProperty('--khv-adapted-cover', 'url("' + next + '")');
            target.style.removeProperty('--khv-title-preview-art');
            target.classList.add('khv-online--art');
        };
        probe.src = next;
    }

    function draw() {
        var next = root.querySelector('.uakino-online__head');
        if (head !== next) {
            restore();
            head = next;
            title = head && head.querySelector('.uakino-online__head-title');
            if (head) head.classList.add('khv-uaf-cover');
        }
        updateArt();
        if (head && root.hasAttribute('data-khv-online-scene')) {
            if (!scene) {
                scene = element('div', 'khv-online__scene khv-uaf-scene khv-title-scene');
                head.parentNode.insertBefore(scene, head);
                scene.appendChild(head);
                story = titleSceneStory(appearance.movie);
                head.appendChild(story.node);
                story.loadLogo();
                unbindOverview = bindOverviewModal(story.overview, root, 'content');
                var controls = scene.nextElementSibling;
                while (controls && controls.matches('.uakino-online__filters, .uakino-online__tabs')) {
                    scene.appendChild(controls);
                    controls = scene.nextElementSibling;
                }
                facts = titleSceneFacts(appearance.movie, appearance.persons);
                facts.classList.add('khv-online__facts');
                scene.appendChild(facts);
                if (Lampa.Layer) Lampa.Layer.update(root);
            }
            return;
        } else {
            unwrap();
            updateArt();
        }
        if (!askedWordmark) {
            askedWordmark = true;
            mediaWordmark(movie, function (mark) {
                if (!live) return;
                url = mark;
                draw();
            });
        }
        if (!url || !title || loading) return;
        var owner = title;
        loading = owner;
        displayArt(owner.parentNode, 'khv-online__wordmark khv-uaf-wordmark', url, function (node) {
            if (loading !== owner) {
                remove(node);
                return;
            }
            image = node;
            owner.parentNode.insertBefore(node, owner);
            owner.classList.add('khv-online__title--wordmark');
        }, movieTitle(movie));
    }

    var observer = window.MutationObserver ? new window.MutationObserver(draw) : null;
    if (observer) observer.observe(root, { childList: true, subtree: true, attributeFilter: ['data-khv-online-scene'] });
    draw();
    return {
        updateArt: updateArt,
        clear: function () {
            live = false;
            if (observer) observer.disconnect();
            restore();
        }
    };
}

function mountLampacScene(root, movie, component, appearance) {
    var series = movie.media_type === 'tv' || !!(movie.first_air_date || (movie.name && !movie.release_date));
    root.setAttribute('data-khv-series', String(series));
    var panel = createOnlinePanel(root, movie, appearance, series, function () {
        var playback = getOnlinePlayback(list, dock, component, series);
        if (playback.target) Lampa.Utils.trigger(playback.target, 'hover:enter');
    }, function () {
        releaseInitial();
        mobile.armSheet();
        openLampacSource(root, dock, panel.source, !panel.target());
    });
    var mobile = mountMobileOnline(root, component, movie, panel);
    var list;
    var dock;
    var filters;
    var placeholder;
    var backButton;
    var backPlaceholder;
    var viewport;
    var clearScrollView;
    var oldMinus;
    var errorText;
    var originalError;
    var initial = true;
    var initialEvents = ['pointerdown', 'touchstart', 'wheel', 'keydown'];
    var keypad = Lampa.Keypad && Lampa.Keypad.listener;

    function releaseInitial() { initial = false; }

    function showFocused(event) {
        if (!viewport) return;
        var box = event.target.getBoundingClientRect();
        var bounds = viewport.getBoundingClientRect();
        var panelTop = panel.node.getBoundingClientRect().top;
        var padding = parseFloat(window.getComputedStyle(viewport.firstElementChild).paddingTop) || 0;
        if (Lampa.Platform.screen('tv') && box.bottom - panelTop + padding <= bounds.height) viewport.Scroll.reset();
        else if (box.top < bounds.top || box.bottom > bounds.bottom) viewport.Scroll.update(event.target, true);
    }

    function groupOf(node) {
        if (!node || !list.contains(node)) return -1;
        if (!panel.node.contains(node)) return 2;
        return panel.cover.contains(node) && !panel.actions.contains(node) ? 0 : 1;
    }

    function navigate(event) {
        var up = event.code === 38 || event.code === 29460;
        var down = event.code === 40 || event.code === 29461;
        var navigator = window.Navigator;
        var controller = Lampa.Controller;
        if ((!up && !down) || !event.enabled || !event.event || event.event.defaultPrevented || !list || !navigator
            || !root.classList.contains('activity--active') || !Lampa.Platform.screen('tv')
            || controller.enabled().name !== 'content') return;
        var focused = navigator.getFocusedElement();
        var from = groupOf(focused);
        if (from < 0) return;
        var step = up ? -1 : 1;
        var candidate = navigator.canmove(up ? 'up' : 'down');
        var to = groupOf(candidate);
        if (onlineSelectorVisible(candidate) && (to === from || to === from + step)) return;

        // Keep vertical navigation between the adjacent sections when columns do not line up.
        var groups = [panel.cover, panel.node, list];
        var fromBox = focused.getBoundingClientRect();
        var target;
        for (var section = from + step; section >= 0 && section < groups.length && !target; section += step) {
            var distance = Infinity;
            var selectors = groups[section].querySelectorAll('.selector');
            for (var i = 0; i < selectors.length; i++) {
                var node = selectors[i];
                if (groupOf(node) !== section || !onlineSelectorVisible(node)) continue;
                var box = node.getBoundingClientRect();
                var x = box.left + box.width / 2 - (fromBox.left + fromBox.width / 2);
                var y = box.top + box.height / 2 - (fromBox.top + fromBox.height / 2);
                var score = x * x + y * y;
                if (score >= distance) continue;
                target = node;
                distance = score;
            }
        }
        if (!target) return;
        controller.collectionAppend([target]);
        controller.collectionFocus(target, list, true);
        event.event.preventDefault();
    }

    if (keypad) keypad.follow('keydown', navigate);
    panel.node.addEventListener('hover:focus', showFocused, true);
    initialEvents.forEach(function (event) {
        (event === 'keydown' ? window : root).addEventListener(event, releaseInitial, true);
    });

    function draw() {
        if (!list) {
            dock = root.querySelector('.explorer__files-head');
            list = root.querySelector('.explorer__files-body .torrent-list');
            if (!dock || !list) {
                list = null;
                return;
            }
            viewport = list.closest('.scroll');
            if (viewport && (!viewport.Scroll || typeof viewport.Scroll.minus !== 'function')) viewport = null;
            placeholder = document.createComment('KinoHub Vision');
            dock.parentNode.insertBefore(placeholder, dock);
            oldMinus = viewport && viewport.mheight;
            if (viewport) viewport.Scroll.minus();
            if (viewport && Lampa.Platform.screen('tv')) {
                clearScrollView = watchOnlineScrollView(viewport);
            }
            panel.actions.appendChild(dock);
            filters = mountLampacFilters(dock, component);
            root.classList.add('khv-online--with-cover');
        }
        // Lampac clears the episode body on a source or filter change. Reattach the same toolbar and handlers.
        var moved = panel.node.parentNode !== list;
        if (moved) list.insertBefore(panel.node, list.firstChild);
        var line = dock.querySelector('.torrent-filter');
        if (line && (!backPlaceholder || !line.contains(backPlaceholder))) {
            var nativeBack = line.querySelector('.filter--back');
            if (nativeBack) {
                backButton = nativeBack;
                backPlaceholder = document.createComment('KinoHub Vision');
                nativeBack.parentNode.replaceChild(backPlaceholder, nativeBack);
                if (window.Navigator && typeof window.Navigator.remove === 'function') window.Navigator.remove(nativeBack);
            }
        }
        var actionHost = line || panel.actions;
        var movedActions = panel.source.parentNode !== actionHost;
        if (movedActions) {
            actionHost.insertBefore(panel.source, actionHost.firstChild);
            actionHost.insertBefore(panel.play, panel.source);
        }
        panel.updateArt();
        Array.prototype.forEach.call(list.querySelectorAll('.online-prestige__info .online-prestige-rate'), function (rate) {
            if (rate.parentNode.tagName === 'SPAN') rate.parentNode.classList.add('khv-episode-rating');
        });
        var playback = getOnlinePlayback(list, dock, component, series);
        var nativeError = list.querySelector('.online-empty__time');
        if (nativeError && nativeError !== errorText && nativeError.textContent.indexOf('(undefined)') !== -1) {
            errorText = nativeError;
            originalError = nativeError.textContent;
            errorText.textContent = 'Пошук не дав результатів. Оберіть інше джерело.';
        }
        var becamePlayable = !panel.target() && playback.target;
        var status = list.querySelector('.online-empty__title') ? 'empty'
            : list.querySelector('.online-empty__templates') ? 'searching' : '';
        panel.update(playback, dock, status);
        if (filters) filters.update(playback.visibleRows.length);
        mobile.update(playback);
        if ((moved || movedActions) && Lampa.Layer) Lampa.Layer.update(root);
        if ((moved || movedActions || becamePlayable) && root.classList.contains('activity--active') && Lampa.Platform.screen('tv')
            && Lampa.Controller.enabled().name === 'content') {
            Array.prototype.forEach.call(panel.node.querySelectorAll('.selector'), function (node) {
                if (onlineSelectorVisible(node)) Lampa.Controller.collectionAppend([node]);
            });
        }

        if (initial && viewport && (moved || panel.target())) {
            if (panel.target()) releaseInitial();
            viewport.Scroll.reset();
            if (Lampa.Platform.screen('tv') && Lampa.Controller.enabled().name === 'content') {
                Lampa.Controller.collectionSet(root, false, true);
                Lampa.Controller.collectionFocus(panel.target() ? panel.play : panel.source, root, true);
            }
        }
    }

    var observer = window.MutationObserver ? new window.MutationObserver(draw) : null;
    if (observer) observer.observe(root, { childList: true, subtree: true, attributeFilter: ['data-khv-online-scene'] });
    window.addEventListener('resize', draw);
    draw();
    function clear() {
        if (observer) observer.disconnect();
        window.removeEventListener('resize', draw);
        if (clearScrollView) clearScrollView();
        if (keypad) keypad.remove('keydown', navigate);
        if (filters) filters.clear();
        mobile.clear();
        initialEvents.forEach(function (event) {
            (event === 'keydown' ? window : root).removeEventListener(event, releaseInitial, true);
        });
        var active = activeView();
        var contentActive = active && active.root === root && Lampa.Controller.enabled().name === 'content';
        var focused = contentActive && root.querySelector('.focus');
        if (errorText && root.contains(errorText)) errorText.textContent = originalError;
        remove(panel.play);
        remove(panel.source);
        if (backPlaceholder && dock.contains(backPlaceholder)) {
            backPlaceholder.parentNode.replaceChild(backButton, backPlaceholder);
        }
        if (placeholder && placeholder.parentNode) {
            placeholder.parentNode.insertBefore(dock, placeholder);
            remove(placeholder);
        }
        if (viewport) viewport.Scroll.minus(oldMinus);
        if (list) Array.prototype.forEach.call(list.querySelectorAll('.khv-episode-rating'), function (rating) {
            rating.classList.remove('khv-episode-rating');
        });
        if (panel.node.contains(document.activeElement)) document.activeElement.blur();
        panel.clear();
        root.classList.remove('khv-online--with-cover');
        if (Lampa.Layer) Lampa.Layer.update(root);
        if (contentActive && Lampa.Platform.screen('tv')) {
            Lampa.Controller.collectionSet(root, false, true);
            Lampa.Controller.collectionFocus(focused && root.contains(focused) ? focused : false, root, true);
        }
    }
    return {
        updateArt: panel.updateArt,
        clear: clear
    };
}

function watchOnlineScrollView(viewport) {
    var header = document.body.classList.contains('khv-tizen-4') && document.querySelector('.head');
    var body = viewport.Scroll.body(true);
    var resultFocused = Boolean(body.querySelector('.online-prestige.focus'));
    function resize() {
        viewport.style.setProperty('--khv-online-head-height', Math.ceil(header.getBoundingClientRect().height) + 'px');
    }
    function sync() {
        var scrolled = viewport.Scroll.position() < -1;
        if (header) viewport.classList.toggle('khv-online--scrolled', scrolled);
        viewport.classList.toggle('khv-online--results', scrolled && resultFocused);
    }
    function focus(event) {
        resultFocused = Boolean(event.target.closest('.online-prestige'));
        sync();
    }
    var observer = new window.MutationObserver(sync);
    observer.observe(body, { attributes: true, attributeFilter: ['style'] });
    viewport.addEventListener('hover:focus', focus, true);
    if (header) {
        window.addEventListener('resize', resize);
        resize();
    }
    sync();
    return function () {
        observer.disconnect();
        viewport.removeEventListener('hover:focus', focus, true);
        window.removeEventListener('resize', resize);
        viewport.style.removeProperty('--khv-online-head-height');
        viewport.classList.remove('khv-online--scrolled', 'khv-online--results');
    };
}

function openLampacSource(root, dock, trigger, recovery) {
    var select = Lampa.Select;
    if (!select || (select.opened && select.opened())) return;
    var activity = Lampa.Activity.active();
    var restoreDomFocus = document.activeElement === trigger;
    var picker = dock && dock.querySelector('.filter--sort');
    var events = select.listener;

    function restore(back) {
        if (Lampa.Activity.active() !== activity) return;
        if (back) back();
        else Lampa.Controller.toggle('content');
        if (!root.contains(trigger)) return;
        Lampa.Controller.collectionAppend([trigger]);
        Lampa.Controller.collectionFocus(trigger, root, true);
        if (restoreDomFocus) trigger.focus({ preventScroll: true });
    }

    function retry() {
        if (Lampa.Activity.active() !== activity) return;
        Lampa.Activity.replace();
    }

    var retryItem = {
        title: 'Повторити пошук',
        subtitle: 'Список джерел поки недоступний',
        onSelect: retry
    };

    function prepare(event) {
        var menu = event.active;
        var back = menu.onBack;
        menu.title = 'Джерело';
        menu.onBack = function () { restore(back); };
        var sources = menu.items.filter(function (item) { return item && item.source && !item.hide; });
        if (!sources.length) {
            menu.items = [retryItem].concat(menu.items);
        } else if (recovery) {
            var current = sources.findIndex(function (item) { return item.selected; });
            var next = sources.slice(current + 1).concat(sources.slice(0, Math.max(0, current)))
                .find(function (item) { return !item.ghost && !item.noenter; });
            if (next) menu.items = [{
                title: 'Наступне джерело',
                subtitle: next.title,
                onSelect: function () { menu.onSelect(next); }
            }].concat(menu.items);
        }
    }

    if (picker && events) {
        events.follow('preshow', prepare);
        try {
            Lampa.Utils.trigger(picker, 'hover:enter');
        } finally {
            events.remove('preshow', prepare);
        }
    } else select.show({ title: 'Джерело', items: [retryItem], onBack: function () { restore(); } });
}

function onlineSelectorVisible(node) {
    return Boolean(node && node.offsetWidth && node.offsetHeight && !node.hidden && !node.disabled
        && !node.hasAttribute('aria-hidden') && window.getComputedStyle(node).visibility !== 'hidden');
}

function mountMobileOnline(root, component, movie, panel) {
    var narrow = window.matchMedia('(max-width: 640px)');
    var select = Lampa.Select;
    var events = select && select.listener;
    var entries = new WeakMap();
    var seasons = Object.create(null);
    var currentPlayback;
    var getEpisodes = component && component.getEpisodes;
    var catalogSource = movie.source || 'tmdb';
    var seriesId = Number(movie.tmdb_id) || ((catalogSource === 'tmdb' || catalogSource === 'cub') && Number(movie.id));
    var tmdb = Lampa.Api && Lampa.Api.sources && Lampa.Api.sources.tmdb;
    var title = element('small', 'khv-online__head-title', movieTitle(movie));
    var sheet;
    var close;
    var armed = false;
    var armTimer;
    var live = true;

    function collect(season, callback) {
        if (!live || !narrow.matches || !(season > 0)) return getEpisodes.apply(this, arguments);
        var state = seasons[season] || (seasons[season] = { episodes: {}, loaded: false });
        return getEpisodes.call(this, season, function (episodes) {
            if (live) state.loaded = true;
            if (live && Array.isArray(episodes)) {
                episodes.forEach(function (episode) {
                    if (episode && episode.episode_number) state.episodes[episode.episode_number] = episode;
                });
            }
            if (callback) callback.apply(this, arguments);
            refreshEpisodes(Number(season));
        });
    }

    function episodeOverview(episode) {
        return episode && typeof episode.overview === 'string' ? episode.overview.trim() : '';
    }

    function refreshEpisodes(season) {
        if (live && narrow.matches && currentPlayback && currentPlayback.season === season) updateEpisodes(currentPlayback);
    }

    function loadEnglishOverviews(season, state) {
        var language = String(Lampa.Storage.field('tmdb_lang') || 'en');
        if (state.english || /^en(?:[-_]|$)/i.test(language) || !Number.isInteger(seriesId) || seriesId <= 0
            || !tmdb || typeof tmdb.get !== 'function') return;
        var overviews = state.english = {};
        tmdb.get('tv/' + seriesId + '/season/' + season, { langs: 'en' }, function (result) {
            if (!live || !result || !Array.isArray(result.episodes)) return;
            result.episodes.forEach(function (episode) {
                var overview = episodeOverview(episode);
                if (overview && episode.episode_number) overviews[episode.episode_number] = overview;
            });
            refreshEpisodes(season);
        }, function () {}, { life: 60 });
    }

    function armSheet() {
        if (!events || !narrow.matches) return;
        armed = true;
        window.clearTimeout(armTimer);
        armTimer = window.setTimeout(function () { armed = false; }, 0);
    }

    function armFilterSheet(event) {
        if (event.target.closest('.filter--filter, .khv-online__filter-chip')) armSheet();
    }

    function clearSheet() {
        if (!sheet) return;
        sheet.classList.remove('khv-online-sheet');
        sheet.style.removeProperty('--khv-online-tint');
        remove(close);
        close = sheet = null;
    }

    function showSheet(event) {
        if (!armed || !narrow.matches || !event.html || !root.classList.contains('activity--active')) return;
        clearSheet();
        sheet = event.html[0];
        sheet.classList.add('khv-online-sheet');
        sheet.style.setProperty('--khv-online-tint', root.style.getPropertyValue('--khv-online-tint'));
        var head = sheet.querySelector('.selectbox__head');
        close = element('button', 'khv-online-sheet__close', '×');
        close.type = 'button';
        close.setAttribute('aria-label', 'Закрити');
        close.addEventListener('click', function () { select.close(); });
        head.appendChild(close);

        var items = event.active.items.filter(function (item) { return item && !item.hide && !item.separator; });
        if (items.some(function (item) { return item.source; })) {
            head.querySelector('.selectbox__title').textContent = 'Джерело';
        }
        Array.prototype.forEach.call(sheet.querySelectorAll('.selectbox-item'), function (item, index) {
            var option = items[index];
            if (!option || !option.source) return;
            var label = item.querySelector('.selectbox-item__title');
            var name = sourceLabel(label && label.textContent);
            if (name.quality && label) {
                label.textContent = name.title;
                label.insertBefore(element('small', 'khv-online__quality', name.quality), label.firstChild);
            }
            var dot = element('span', 'khv-online-sheet__status');
            dot.setAttribute('aria-hidden', 'true');
            dot.classList.toggle('khv-online-sheet__status--offline', Boolean(option.ghost));
            item.appendChild(dot);
        });
    }

    if (typeof getEpisodes === 'function') component.getEpisodes = collect;
    if (events) {
        events.follow('fullshow', showSheet);
        events.follow('hide', clearSheet);
        panel.node.addEventListener('hover:enter', armFilterSheet, true);
    }
    return {
        armSheet: armSheet,
        update: function (playback) {
            currentPlayback = playback;
            root.classList.toggle('khv-online--single-result', playback.total === 1);
            if (!narrow.matches) { remove(title); return; }
            var header = document.querySelector('.head__title');
            if (header && title.parentNode !== header) header.appendChild(title);
            if (!playback.season || !playback.visibleRows.length) return;
            var season = playback.season;
            if (!seasons[season] && typeof getEpisodes === 'function') collect.call(component, season);
            updateEpisodes(playback);
        },
        clear: function () {
            live = false;
            window.clearTimeout(armTimer);
            if (component && component.getEpisodes === collect) component.getEpisodes = getEpisodes;
            if (events) {
                events.remove('fullshow', showSheet);
                events.remove('hide', clearSheet);
                panel.node.removeEventListener('hover:enter', armFilterSheet, true);
            }
            clearSheet();
            remove(title);
            root.classList.remove('khv-online--portrait');
            root.style.removeProperty('--khv-online-tint');
            Array.prototype.forEach.call(root.querySelectorAll('.khv-online__episode-meta, .khv-online__episode-descr, .khv-online__episode-overlay'), remove);
            Array.prototype.forEach.call(root.querySelectorAll('.online-prestige--full'), function (row) {
                row.style.removeProperty('--khv-episode-index');
            });
        }
    };

    function updateEpisodes(playback) {
        var season = playback.season;
        var state = seasons[season];
        var missingOverview = false;
        playback.visibleRows.forEach(function (row, index) {
            if (!row.isConnected) return;
            var number = Number(onlineText(row, '.online-prestige__episode-number')) || index + 1;
            var episode = state && state.episodes[number] || {};
            var entry = entries.get(row);
            if (!entry) {
                entry = createMobileEpisode(row);
                if (!entry) return;
                entries.set(row, entry);
            }
            row.style.setProperty('--khv-episode-index', String(index + 1));
            setOnlineText(entry.number, 'S' + season + '·E' + number);
            setOnlineText(entry.quality, onlineText(row, '.online-prestige__quality'));
            var rating = onlineText(row, '.online-prestige-rate').replace(/^★\s*/, '★ ');
            setOnlineText(entry.rating, rating || (episode.vote_average ? '★ ' + Number(episode.vote_average).toFixed(1) : ''));
            var date = episode.air_date && Lampa.Utils.parseTime(episode.air_date);
            setOnlineText(entry.date, date && date.full || '');
            var localized = episodeOverview(episode);
            var english = !localized && state && state.english && state.english[number];
            if (english) entry.descr.setAttribute('lang', 'en');
            else entry.descr.removeAttribute('lang');
            setOnlineText(entry.descr, localized || english || '');
            if (!localized && !english) missingOverview = true;
            var duration = onlineText(row, '.online-prestige__time');
            setOnlineText(entry.time, /^\d\d:\d\d$/.test(duration) ? duration + ':00' : duration);
            var percent = Math.round(onlineProgress(row));
            setOnlineText(entry.percent, percent && percent < 90 ? percent + '%' : '');
            entry.bar.style.width = percent + '%';
            entry.bar.parentNode.hidden = percent === 0;
        });
        if (missingOverview && state && state.loaded) loadEnglishOverviews(season, state);
    }
}

function sourceLabel(value) {
    var name = String(value || '');
    var resolution = name.match(/(?:\s*[~–—-]\s*|\s+)(\d{3,4})p?$/i);
    if (!resolution) return { title: name, quality: '' };
    var height = Number(resolution[1]);
    return { title: name.slice(0, resolution.index).trim(), quality: height >= 2160 ? '4K' : height >= 1080 ? 'FHD' : height >= 720 ? 'HD' : 'SD' };
}

function createMobileEpisode(row) {
    var img = row.querySelector('.online-prestige__img');
    var copy = row.querySelector('.online-prestige__body');
    if (!img || !copy) return null;
    var details = copy.insertBefore(element('div', 'khv-online__episode-meta'), copy.firstChild);
    var quality = details.appendChild(element('span', 'khv-online__quality'));
    var rating = details.appendChild(element('span', 'khv-online__episode-rating'));
    var date = details.appendChild(element('span', 'khv-online__episode-date'));
    var descr = copy.appendChild(element('p', 'khv-online__episode-descr'));
    var overlay = img.appendChild(element('div', 'khv-online__episode-overlay'));
    overlay.setAttribute('aria-hidden', 'true');
    var number = overlay.appendChild(element('span', 'khv-online__episode-number'));
    var time = overlay.appendChild(element('span', 'khv-online__episode-time'));
    var percent = overlay.appendChild(element('span', 'khv-online__episode-percent'));
    var progress = overlay.appendChild(element('div', 'khv-online__episode-progress'));
    return { number: number, time: time, percent: percent, bar: progress.appendChild(element('div')),
        quality: quality, rating: rating, date: date, descr: descr };
}

function mountLampacFilters(dock, component) {
    var native = dock.querySelector('.torrent-filter .filter--filter');
    var events = Lampa.Select && Lampa.Select.listener;
    if (!native || !events || !component || typeof component.getChoice !== 'function') return null;
    var labels = { season: Lampa.Lang.translate('torrent_serial_season'), voice: Lampa.Lang.translate('torrent_parser_voice') };
    var types = Object.keys(labels);
    var originalLabel = native.getAttribute('aria-label');
    var buttons = {};
    var values = {};
    var captions = {};
    var currentItems;
    var original = component.selected;
    var live = true;

    function readOptions(items) {
        var result = original.apply(this, arguments);
        if (live) currentItems = items;
        return result;
    }

    function open(type) {
        var target;
        var back;
        function findGroup(event) {
            if (!event.active || !Array.isArray(event.active.items) || !event.html) return;
            var entries = event.active.items.filter(function (entry) { return entry && !entry.hide && !entry.separator; });
            var index = entries.findIndex(function (entry) { return entry.stype === type && entry.items && entry.items.length; });
            if (index >= 0) {
                target = event.html[0].querySelectorAll('.selectbox-item')[index];
                back = event.active.onBack;
            }
        }
        // Open the native category first so Lampac supplies the options and all selection handlers.
        events.follow('fullshow', findGroup);
        try {
            Lampa.Utils.trigger(native, 'hover:enter');
        } finally {
            events.remove('fullshow', findGroup);
        }
        if (!target) return;
        function setBack(event) { if (back && event.active) event.active.onBack = back; }
        events.follow('preshow', setBack);
        try {
            Lampa.Utils.trigger(target, 'hover:enter');
        } finally {
            events.remove('preshow', setBack);
        }
    }

    function currentValue(type, choice, summary) {
        if (currentItems) {
            var items = Array.isArray(currentItems[type]) ? currentItems[type] : [];
            var index = choice[type];
            if (type === 'voice' && items[0] === Lampa.Lang.translate('lampac_choose_voice')
                && typeof component.voiceCatalogInlineIndex === 'function') index = component.voiceCatalogInlineIndex();
            return items[index] || items[0] || '';
        }
        // A module enabled on an open page can already have a selected season and voice.
        if (type === 'voice' && summary && choice.voice_name) return choice.voice_name;
        var prefix = labels[type] + ': ';
        var start = summary.indexOf(prefix);
        if (start < 0) return '';
        var value = summary.slice(start + prefix.length);
        if (type === 'season') return (value.match(/^\d+/) || [])[0] || '';
        return value.split(', ' + labels.season + ':')[0];
    }

    types.forEach(function (type) {
        var chip = button('khv-online__filter-chip', '', function () { open(type); });
        chip.hidden = true;
        captions[type] = chip.appendChild(element('span', '', labels[type]));
        values[type] = chip.appendChild(element('span', 'khv-online__filter-value'));
        buttons[type] = native.parentNode.insertBefore(chip, native);
    });
    if (typeof original === 'function') component.selected = readOptions;

    function setCompact(compact) {
        native.classList.toggle('khv-online__filter-more', compact);
        if (compact) native.setAttribute('aria-label', 'Усі фільтри');
        else if (originalLabel === null) native.removeAttribute('aria-label');
        else native.setAttribute('aria-label', originalLabel);
    }

    return {
        update: function (total) {
            var chosen = component.getChoice() || {};
            var summary = onlineText(native, 'div:not(.hide)');
            var mobile = window.innerWidth <= 640;
            var compact = false;
            types.forEach(function (type) {
                var value = native.classList.contains('hide') ? '' : String(currentValue(type, chosen, summary));
                if (type === 'season' && /^\d+\s+/.test(value)) value = value.match(/^\d+/)[0];
                var caption = type === 'season' && total ? 'Епізодів: ' + total : type === 'voice' ? 'Озвучення' : 'Сезон';
                setOnlineText(captions[type], mobile ? caption : labels[type]);
                buttons[type].setAttribute('aria-label', labels[type] + ' ' + value);
                if (mobile && type === 'season' && /^\d+$/.test(value)) value = labels[type] + ' ' + value;
                setOnlineText(values[type], value);
                buttons[type].hidden = !value;
                if (value) compact = true;
            });
            setCompact(compact);
        },
        clear: function () {
            live = false;
            if (component.selected === readOptions) component.selected = original;
            types.forEach(function (type) { remove(buttons[type]); });
            setCompact(false);
        }
    };
}

function getOnlinePlayback(list, dock, component, series) {
    var visibleRows = list ? Array.prototype.filter.call(list.querySelectorAll('.online-prestige--full'), function (row) {
        return !row.classList.contains('hide');
    }) : [];
    var rows = visibleRows.filter(function (row) {
        return row.classList.contains('selector') && row.getAttribute('aria-disabled') !== 'true' && row.style.opacity !== '0.5';
    });
    var selected = component && typeof component.getChoice === 'function' ? component.getChoice() : null;
    var watched = component && typeof component.watched === 'function' ? component.watched() : null;
    var seasonLabel = onlineText(dock, '.filter--filter > div').match(/(?:сезон|season)\s*:\s*(\d+)/i);
    var season = series ? (seasonLabel ? Number(seasonLabel[1]) : (Number(selected && selected.season) || 0) + 1) : 0;
    var episode = Number(selected && selected.episodes_view && selected.episodes_view[season]);
    if (!episode && season && watched && season === Number(watched.season)) episode = Number(watched.episode);

    function episodeNumber(row) {
        return Number(onlineText(row, '.online-prestige__episode-number')) || visibleRows.indexOf(row) + 1;
    }

    function seen(row) {
        var done = onlineProgress(row);
        return done >= 90 || (!done && Boolean(row.querySelector('.online-prestige__viewed')));
    }

    var last = rows.filter(function (row) {
        if (season && episode) return episodeNumber(row) === episode
            && (onlineProgress(row) > 0 || row.querySelector('.online-prestige__viewed'));
        return onlineProgress(row) > 0 || row.querySelector('.online-prestige__viewed');
    }).pop();
    var next = rows[rows.indexOf(last) + 1];
    var target = last && seen(last) && next || last || rows[0];
    var watchedCount = series ? rows.filter(seen).length : 0;
    return {
        target: target,
        label: (target === last && target && onlineProgress(target) > 0 && !seen(target) ? 'Продовжити' : 'Дивитися')
            + (series && target ? ' · S' + season + ' E' + episodeNumber(target) : ''),
        voice: selected && selected.voice_name || '',
        season: season,
        visibleRows: visibleRows,
        total: rows.length,
        watched: watchedCount,
        percent: series && rows.length ? Math.round(watchedCount / rows.length * 100) : target ? onlineProgress(target) : 0
    };
}

function onlineProgress(row) {
    var bar = row.querySelector('.online-prestige__timeline .time-line > div');
    return bar ? Math.max(0, Math.min(100, parseFloat(bar.style.width) || 0)) : 0;
}

function onlineText(node, selector) {
    var field = node && node.querySelector(selector);
    return field ? field.textContent.trim() : '';
}

function setOnlineText(node, value) {
    if (node.textContent !== value) node.textContent = value;
    node.hidden = !value;
}

function tintOnlineArtwork(root, image) {
    try {
        var canvas = element('canvas');
        canvas.width = canvas.height = 6;
        var ctx = canvas.getContext('2d');
        ctx.drawImage(image, 0, 0, 6, 6);
        var pixels = ctx.getImageData(0, 0, 6, 6).data;
        var rgb = [0, 0, 0];
        for (var i = 0; i < pixels.length; i += 4) {
            rgb[0] += pixels[i];
            rgb[1] += pixels[i + 1];
            rgb[2] += pixels[i + 2];
        }
        var brightest = Math.max.apply(Math, rgb) / 36;
        var factor = brightest ? Math.min(.65, 92 / brightest) : 0;
        if (factor) root.style.setProperty('--khv-online-tint', 'rgb(' + rgb.map(function (value) {
            return Math.max(27, Math.round(value * factor / 36));
        }).join(',') + ')');
    } catch (error) {
        // Image hosts without canvas access keep the neutral background.
    }
}

function createOnlinePanel(root, movie, appearance, series, playOnline, selectSource) {
    var live = true;
    var activeTarget;
    var title = series && movie.name || movieTitle(movie);
    var score = Number(movie.vote_average);
    var year = String(movie.release_date || movie.first_air_date || '').slice(0, 4);
    var overview = movie.overview || '';
    var node = element('div', 'khv-online__scene');
    var cover = element('section', 'khv-online__cover khv-cover nova-hero mobui-online__poster');
    var media = element('div', 'khv-online__media khv-title-scene__art');
    media.setAttribute('aria-hidden', 'true');
    var copy = element('div', 'khv-online__cover-copy nova-hero__body');
    var headline = element('h2', 'khv-online__cover-title nova-hero__title', title);
    var meta = element('p', 'nova-hero__meta');
    var actions = element('div', 'khv-online__actions nova-hero__actions mobui-online__bottom');
    // Lampac may remove its filter line with jQuery before these buttons are reattached.
    var source = button('khv-online__source', '', selectSource, true);
    var sourceCaption = source.appendChild(element('span', 'khv-online__source-caption', 'Змінити джерело'));
    var sourceValue = source.appendChild(element('span', 'khv-online__source-name'));
    source.setAttribute('aria-haspopup', 'listbox');
    var badges = element('div', 'mobui-online__badges');
    var sourceBadge = element('span', 'nova-badge');
    var voiceBadge = element('span', 'nova-badge');
    var seasonLine = element('div', 'nova-hero__season');
    seasonLine.setAttribute('role', 'status');
    var seasonText = seasonLine.appendChild(element('span'));
    var searchProgress = seasonLine.appendChild(element('div', 'khv-online__search-progress broadcast__scan'));
    searchProgress.appendChild(element('div'));
    searchProgress.setAttribute('aria-hidden', 'true');
    seasonLine.hidden = searchProgress.hidden = true;
    var progress = element('div', 'nova-hero__progress');
    var bar = element('div');
    var play = button('khv-online__resume nova-btn nova-btn--main mobui-online__watch', '', playOnline, true);
    var playLabel = element('span');
    var episodeLabel = element('span', 'khv-online__resume-episode');
    var currentSource;
    var currentVoice;
    var artKey;
    var artNode;
    var askedWordmark = false;
    var story;
    var facts = titleSceneFacts(appearance.movie, appearance.persons);
    facts.classList.add('khv-online__facts');
    facts.hidden = true;
    var overviewCleanups = [];

    function watchOverview(text) {
        var unbind = bindOverviewModal(text, root, 'content');
        if (unbind) overviewCleanups.push(unbind);
    }

    function appendOverview(parent, className) {
        if (!overview) return;
        var text = element('p', className, overview);
        parent.appendChild(text);
        watchOverview(text);
    }

    play.hidden = true;
    play.classList.remove('selector');
    play.appendChild(playLabel);
    play.appendChild(episodeLabel);
    actions.appendChild(play);
    actions.appendChild(source);
    badges.appendChild(sourceBadge);
    badges.appendChild(voiceBadge);

    copy.appendChild(headline);
    copy.appendChild(meta);
    appendOverview(copy, 'nova-hero__descr');
    copy.appendChild(actions);
    copy.appendChild(seasonLine);
    cover.appendChild(media);
    cover.appendChild(badges);
    cover.appendChild(copy);
    progress.appendChild(bar);
    cover.appendChild(progress);
    node.appendChild(cover);
    node.appendChild(facts);

    var mobile = element('div', 'khv-online__mobile-info mobui-online');
    var tags = (Array.isArray(movie.genres) ? movie.genres : []).filter(function (genre) {
        return genre && genre.name && Number(genre.id) > 0;
    });
    var age = Lampa.TMDB && typeof Lampa.TMDB.parsePG === 'function' ? Lampa.TMDB.parsePG(movie) : '';
    var duration = Number(series ? (movie.episode_run_time || [])[0] : movie.runtime);
    mobile.appendChild(element('h2', 'mobui-online__title', title));
    mobile.appendChild(element('p', 'mobui-online__meta', [tags.length ? tags[0].name : series ? 'Серіал' : 'Фільм',
        year, age, duration > 0 ? duration + ' хв' : '']
        .filter(Boolean).join(' · ')));
    var ratings = element('div', 'mobui-online__rates');
    var imdb = Number(movie.imdb_rating || movie.vote_imdb);
    [[score, 'TMDB'], [imdb, 'IMDb']].forEach(function (rating) {
        if (!(rating[0] > 0 && rating[0] <= 10)) return;
        var value = element('div', 'mobui-online__rate');
        value.appendChild(element('b', '', rating[0].toFixed(1)));
        value.appendChild(element('small', '', rating[1]));
        ratings.appendChild(value);
    });
    if (ratings.childNodes.length) mobile.appendChild(ratings);
    appendOverview(mobile, 'mobui-online__descr');
    node.appendChild(mobile);

    var viewButton = button('khv-online__layout mobui-online__ctl', '', function () {
        var layout = node.closest('[data-khv-online]');
        if (!layout) return;
        Lampa.Storage.set(PREFIX + 'online_layout', layout.getAttribute('data-khv-online') === 'cards' ? 'rows' : 'cards');
    });
    viewButton.setAttribute('aria-label', series ? 'Змінити вигляд епізодів' : 'Змінити вигляд озвучок');
    viewButton.appendChild(element('span', '', 'Список'));
    viewButton.appendChild(element('span', '', 'Сітка'));
    var tools = element('div', 'khv-online__tools');
    tools.hidden = true;
    var reverse = button('khv-online__reverse mobui-online__ctl', 'Зворотний', function () {
        var root = node.closest('[data-khv-online]');
        var reversed = root.classList.toggle('khv-online--reversed');
        reverse.textContent = reversed ? 'Початковий' : 'Зворотний';
        reverse.setAttribute('aria-pressed', String(reversed));
    });
    reverse.setAttribute('aria-pressed', 'false');
    reverse.hidden = true;
    tools.appendChild(reverse);
    tools.appendChild(viewButton);
    node.appendChild(tools);

    function syncTitleStory(full) {
        if (full && !story) {
            story = titleSceneStory(appearance.movie, { logo: ' khv-online__wordmark' });
            copy.insertBefore(story.node, headline);
            story.loadLogo();
            watchOverview(story.overview);
        }
        if (story) story.node.hidden = !full;
        facts.hidden = !full;
    }

    return {
        node: node,
        cover: cover,
        actions: actions,
        play: play,
        source: source,
        target: function () { return activeTarget; },
        update: function (playback, dock, status) {
            activeTarget = playback.target;
            var resultCount = series ? playback.visibleRows.length : playback.total;
            var provider = onlineText(dock, '.filter--sort > div');
            var duration = onlineText(activeTarget, '.online-prestige__time');
            if (provider !== currentSource || playback.voice !== currentVoice) {
                currentSource = provider;
                currentVoice = playback.voice;
                setOnlineText(sourceBadge, provider);
                setOnlineText(voiceBadge, playback.voice);
                setOnlineText(sourceValue, provider);
            }
            var sourceLabel = activeTarget ? 'Джерело' : 'Змінити джерело';
            setOnlineText(sourceCaption, sourceLabel);
            source.setAttribute('aria-label', provider ? sourceLabel + ' · ' + provider : sourceLabel);
            source.classList.toggle('khv-online__source--recovery', !activeTarget);
            setOnlineText(meta, [score > 0 && score <= 10 ? '★ ' + score.toFixed(1) : '', year, duration].filter(Boolean).join('   '));
            var playText = playback.label.split(' · ');
            setOnlineText(playLabel, playText[0]);
            setOnlineText(episodeLabel, playText[1] || '');
            play.setAttribute('aria-label', playback.label);
            play.hidden = !activeTarget;
            play.classList.toggle('selector', Boolean(activeTarget));
            var searching = !activeTarget && status === 'searching';
            var statusText = '';
            if (activeTarget && series) statusText = 'Переглянуто ' + playback.watched + ' з ' + playback.total;
            else if (!activeTarget && status) statusText = searching ? 'Пошук джерел…' : 'Пошук не дав результатів';
            setOnlineText(seasonText, statusText);
            seasonLine.hidden = seasonText.hidden;
            searchProgress.hidden = !searching;
            node.classList.toggle('khv-online--searching', searching);
            progress.hidden = playback.percent <= 0;
            bar.style.width = playback.percent + '%';
            viewButton.hidden = resultCount < 2;
            reverse.hidden = !series || resultCount < 2;
            tools.hidden = resultCount < 2;
        },
        updateArt: function () {
            if (!cover.isConnected) return;
            var full = root.hasAttribute('data-khv-online-scene');
            var portrait = full && titleScenePortrait();
            node.classList.toggle('khv-title-scene', full);
            root.classList.toggle('khv-online--portrait', portrait);
            syncTitleStory(full);
            var art = titleSceneArt('online', full ? appearance.movie : movie, portrait);
            var key = art + '/' + portrait;
            if (art && artKey !== key) {
                artKey = key;
                var classes = 'khv-online__cover-art khv-title-scene__image mobui-online__img'
                    + (portrait ? ' khv-online__portrait' : '');
                displayArt(media, classes, art, function (node) {
                    if (!live || artKey !== key) {
                        remove(node);
                        return;
                    }
                    remove(artNode);
                    artNode = node;
                    media.style.removeProperty('--khv-title-preview-art');
                    if (portrait) tintOnlineArtwork(root, node);
                }, '', null, portrait);
            }
            if (full || askedWordmark) return;
            askedWordmark = true;
            mediaWordmark(movie, function (url) {
                if (!live) return;
                displayArt(copy, 'khv-online__wordmark mobui-online__logo', url, function (image) {
                    copy.insertBefore(image, headline);
                    headline.classList.add('khv-online__title--wordmark');
                }, title);
            });
        },
        clear: function () {
            live = false;
            overviewCleanups.forEach(function (unbind) { unbind(); });
            remove(node);
        }
    };
}

function titleSceneHandoff(onFinish) {
    var lastView;
    var handoff;
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
    var duration = 260;

    function finish() {
        if (!handoff) return;
        var entry = handoff;
        handoff = null;
        window.clearTimeout(entry.timer);
        if (entry.observer) entry.observer.disconnect();
        entry.to.removeEventListener('load', ready, true);
        entry.to.removeEventListener('animationend', ended);
        entry.to.removeAttribute('data-khv-title-enter');
        entry.to.style.removeProperty('--khv-title-enter-duration');
        entry.from.removeAttribute('data-khv-title-exit');
    }

    function complete() {
        finish();
        onFinish();
    }

    function ended(event) {
        if (handoff && event.target === handoff.to && event.animationName === 'khv-title-enter') complete();
    }

    function onlineCover(root) {
        return root.querySelector('.khv-online__scene.khv-title-scene');
    }

    function reveal() {
        if (!handoff) return;
        var entry = handoff;
        if (!onlineCover(entry.to)) {
            complete();
            return;
        }
        window.clearTimeout(entry.timer);
        if (entry.observer) entry.observer.disconnect();
        entry.to.removeEventListener('load', ready, true);
        entry.to.addEventListener('animationend', ended);
        entry.to.setAttribute('data-khv-title-enter', 'fading');
        entry.timer = window.setTimeout(complete, duration + 100);
    }

    function ready() {
        if (!handoff || handoff.to.getAttribute('data-khv-title-enter') !== 'waiting') return;
        var cover = onlineCover(handoff.to);
        if (!cover || handoff.to.classList.contains('activity--load')) return;
        var art = cover.querySelector('.khv-title-scene__image');
        if (handoff.art && !(art && art.complete && art.naturalWidth) && !cover.querySelector('.khv-online--art')) {
            var backdrop = cover.querySelector('.khv-title-scene__art');
            if (!backdrop) return;
            backdrop.style.setProperty('--khv-title-preview-art', 'url(' + JSON.stringify(handoff.art) + ')');
        }
        var logo = cover.querySelector('.khv-title-scene__logo');
        if (handoff.logo && !(logo && logo.complete && logo.naturalWidth)) return;
        reveal();
    }

    function sync(view, enabled) {
        var previous = lastView;
        lastView = view;
        var animate = enabled && !(reducedMotion && reducedMotion.matches);
        if (handoff && (!animate || !view || view.root !== handoff.to || !handoff.from.isConnected)) finish();
        if (!animate || handoff || !previous || !view || previous.root === view.root
            || !previous.root.isConnected || !view.root.isConnected) return;

        var entering = onlineViewKind(view) && previous.object.component === 'full';
        var returning = view.object.component === 'full' && onlineViewKind(previous);
        if (!entering && !returning) return;
        var movie = entering ? view.object.movie : previous.object.movie;
        var full = entering ? previous.object : view.object;
        if (titleSceneDetails(movie, full).previous !== full) return;
        var from = previous.root.querySelector('.khv-title-scene');
        if (!from) return;
        handoff = { from: previous.root, to: view.root };

        // Lampa still paints the departing activity while its native Back animation runs.
        if (returning) {
            handoff.from.setAttribute('data-khv-title-exit', 'native');
            handoff.timer = window.setTimeout(complete, 260);
            return;
        }

        var art = from.querySelector('.khv-title-scene__image');
        var logo = from.querySelector('.khv-title-scene__logo');
        handoff.art = art && art.complete && art.naturalWidth ? art.currentSrc || art.src : '';
        handoff.logo = Boolean(logo && logo.complete && logo.naturalWidth);
        handoff.from.setAttribute('data-khv-title-exit', 'held');
        handoff.to.style.setProperty('--khv-title-enter-duration', duration + 'ms');
        handoff.to.setAttribute('data-khv-title-enter', 'waiting');
        handoff.to.addEventListener('load', ready, true);
        if (window.MutationObserver) {
            handoff.observer = new window.MutationObserver(ready);
            handoff.observer.observe(handoff.to, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
        }
        // A slow image should not hold up entry to the source controls.
        handoff.timer = window.setTimeout(reveal, 420);
    }

    return { sync: sync, ready: ready };
}

function startVision() {
    if (!Lampa.SettingsApi || !Lampa.Settings || !Lampa.Template || !Lampa.Activity
        || !Lampa.Storage || !Lampa.Storage.listener || !window.$ || window.kinohubVision) return;
    window.kinohubVision = true;
    window.kinohubVisionVersion = '1.1.0-fixed';
    var modules = [heroModule(), studiosModule(), movieModule(), onlineModule()];
    var queued = false;
    var observing;
    var observer = window.MutationObserver ? new window.MutationObserver(queue) : null;
    var clearCore;
    var titleHandoff = titleSceneHandoff(queue);
    // Samsung's 2018 widget UA reports Tizen 4.0 without a model or Chromium version.
    var tizen4 = /\bTizen\s+4\.0(?:\.\d+)*(?=[;)\s]|$)/i.test(window.navigator.userAgent);
    registerSettings(modules);

    function sync() {
        queued = false;
        var master = enabled('enabled', true);
        document.body.classList.toggle('khv-tizen-4', Boolean(master && tizen4));
        var home = master && (enabled('hero', true) || enabled('studios', true));
        var view = master ? activeView() : null;
        var controls = home || (master && (enabled('movie', true) || enabled('online', true)));
        if (controls) {
            var size = choice('description_size', descriptionSizes, 'larger');
            document.body.style.setProperty('--khv-description-scale', { standard: '1', larger: '1.12', large: '1.24' }[size]);
        } else document.body.style.removeProperty('--khv-description-scale');
        var waitingForHome = home && view && view.object.component === 'main'
            && !restrictedCatalog() && !nativeHome(view);
        var target = waitingForHome ? view.root : null;
        if (observer && target !== observing) {
            observer.disconnect();
            if (target) observer.observe(target, { childList: true, subtree: true });
            observing = target;
        }
        if (master && !clearCore) clearCore = addStyle('core');
        titleHandoff.sync(view, master && enabled('movie', true) && enabled('online', true) && enabled('online_fullscreen', true));

        modules.forEach(function (module) {
            try {
                if (master && enabled(module.id, true)) module.sync(view);
                else module.clear();
            } catch (error) {
                console.warn(NAME, module.title, error);
            }
        });
        titleHandoff.ready();

        if (!master && clearCore) {
            clearCore();
            clearCore = null;
            // При вимкненні плагіна прибираємо залишкові класи, щоб не залишати слідів у DOM.
            document.body.classList.remove(
                'khv-tizen-4', 'khv-hero-home', 'khv-apple-movie', 'kinohab-movie-page',
                'khv-fluid-movie', 'khv-reference-online', 'khv-online-fullscreen'
            );
            document.body.style.removeProperty('--khv-description-scale');
        }
    }

    function queue() {
        if (queued) return;
        queued = true;
        // Native builders finish in the same turn. Apply the theme before the browser paints that layout.
        if (window.Promise) window.Promise.resolve().then(sync);
        else window.setTimeout(sync, 0);
    }

    Lampa.Listener.follow('activity', function (event) {
        if (event.type === 'start' || event.type === 'create' || event.type === 'destroy' || event.type === 'archive') queue();
    });
    Lampa.Listener.follow('full', function (event) {
        if (event.type === 'build' || event.type === 'complite') queue();
    });
    Lampa.Storage.listener.follow('change', function (event) {
        if (event.name === 'parental_control' || event.name === 'account'
            || (event.name && event.name.indexOf(PREFIX) === 0)) queue();
    });
    Lampa.Storage.listener.follow('clear', queue);
    queue();
}

if (Lampa && Lampa.Listener) {
    if (window.appready) startVision();
    else Lampa.Listener.follow('app', function (event) {
        if (event.type === 'ready') startVision();
    });
}

})(window, document);