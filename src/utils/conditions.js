export const PW_Conditions = {
    hasAttr: (el, attr) => el.hasAttribute(attr),
    getAttr: (el, attr) => el.getAttribute(attr),
    isVisible: (el) => !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length),
  };
  