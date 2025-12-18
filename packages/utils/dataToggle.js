
/**
 * @description
 * Validate if the element is a string or object
 * If string, it queries the DOM for the element, If object, it returns the object
 * @param {node} element 
 * @returns null
 */
function validateElements(element) {
  if (typeof element === 'string' ) {
    const newElement = document.querySelector(element);
    if (newElement) return newElement;
  }

  if (typeof element === 'object' ) return element;

  return null;
}

/**
 * Set data-active attribute toggle
 * It toggles the value between 'true' and 'false'
 * Useful for toggling states in DOM elements
 * @param {node||string} element
 * @returns null - stop
 */
function dataToggle(element) {
  let el = validateElements(element);

  if (!el) return null;

  if (el.dataset.active === 'true') {
    el.dataset.active = 'false';
  } else {
    el.dataset.active = 'true';
  }
}

function dataToggleTrigger(element, trigger, config = {}) {
  const el = validateElements(element);
  const trg = validateElements(trigger);
  const {
    closeTrigger,
  } = config

  if (!el || !trg) return null;

  trg.addEventListener('click', () => {
    dataToggle(el);
  });

  if (closeTrigger) {
    closeTrigger.addEventListener('click', () => {
      dataToggle(el);
    });
  }
}

module.exports = {
  dataToggle,
  dataToggleTrigger
};