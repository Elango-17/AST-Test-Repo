export function add(a, b) {
  return a + b;
}

export const multiply = (a, b) => {
  return a * b;
};

export function operate(a, b, fn) {
  return fn(a, b);
}