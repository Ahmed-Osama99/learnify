// final price after the discount, e.g. $200 with 55% off => $90
export const getFinalPrice = ({ price, discount }) =>
  Math.floor((price * (100 - discount)) / 100);
