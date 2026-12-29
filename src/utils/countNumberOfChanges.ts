export const countNumberOfChanges = (
  array1: string[],
  array2: string[]
): number => {
  const set2 = new Set(array2);
  const uniqueInArray1 = array1.filter((item) => !set2.has(item));
  return new Set(uniqueInArray1).size;
};
