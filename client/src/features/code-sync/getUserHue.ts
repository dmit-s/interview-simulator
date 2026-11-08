export const getUserHue = (name: string) => {
  const hash = [...name].reduce(
    (acc, char) => (acc * 31 + char.charCodeAt(0)) % 360,
    0,
  );

  return hash;
};
