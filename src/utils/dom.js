export const PW_DOM = {
    qs(selector, scope = document) {
      return scope.querySelector(selector);
    },
  
    qsa(selector, scope = document) {
      return Array.from(scope.querySelectorAll(selector));
    }
  };
