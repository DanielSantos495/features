const { validateElements, closePullTrigger } = require("./tools");

/**
 * Set data-active attribute toggle
 * It toggles the value between 'true' and 'false'
 * Useful for toggling states in DOM elements
 * @param {node||string} element
 * @param {function} customCode - optional custom code to run after toggle
 * @returns null - stop
 */
function dataToggle(element, customCode) {
  let el = validateElements(element);

  if (!el) return null;

  if (el.dataset.active === 'true') {
    el.dataset.active = 'false';
  } else {
    el.dataset.active = 'true';
  }

  if (customCode) customCode(el.dataset.active, el);
}

/**
 * @description
 * Open and close funcionality
 * @param {node||string} element
 * @param {node||string} trigger
 * @param {object} config
 * @returns null - stop
 */
function dataToggleTrigger(element, trigger, config = {}) {
  const el = validateElements(element);
  const trg = validateElements(trigger);
  const {
    closeTrigger, // node||string - optional
    customCode // function - optional custom code to run after toggle
  } = config

  if (!el || !trg) return null;

  trg.addEventListener('click', () => {
    dataToggle(el, customCode);
  });

  if (closeTrigger) closePullTrigger(closeTrigger, el, customCode)
}

module.exports = {
  dataToggle,
  dataToggleTrigger
};