
/**
 * @description
 * Validate if the element is a string or object
 * If string, it queries the DOM for the element, If object, it returns the object
 * @warning Not exportable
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
 * @description
 * Change status to false with own trigger
 * @warning Not exportable
 * @param {node||string} trigger 
 * @param {node||string} element 
 * @param {function} customCode - optional custom code to run after toggle
 * @return null - stop
 */
function closePullTrigger(trigger, element, customCode) {
  const trg = validateElements(trigger);

  if (!trg) return null;

  trg.addEventListener('click', () => {
    element.dataset.active = 'false';
    if (customCode) customCode(element.dataset.active, element)
  });
}

module.exports = {
  validateElements,
  closePullTrigger
}