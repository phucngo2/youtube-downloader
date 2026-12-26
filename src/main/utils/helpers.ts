export const debounce = <A extends unknown[]>(
  fn: (this: unknown, ...args: A) => void,
  ms = 300,
): ((this: unknown, ...args: A) => void) => {
  let timeoutId: ReturnType<typeof setTimeout>;
  return function (this: unknown, ...args: A): void {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn.apply(this, args), ms);
  };
};

export const throttle = <A extends unknown[]>(
  fn: (this: unknown, ...args: A) => void,
  ms = 300,
): ((this: unknown, ...args: A) => void) => {
  let wait = false;
  return function (this: unknown, ...args: A): void {
    if (!wait) {
      fn.apply(this, args);
      wait = true;
      setTimeout(function () {
        wait = false;
      }, ms);
    }
  };
};
