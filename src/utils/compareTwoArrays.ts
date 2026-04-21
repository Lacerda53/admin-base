function objectsAreEqual(
  objA: Record<string, unknown>,
  objB: Record<string, unknown>
) {
  return JSON.stringify(objA) === JSON.stringify(objB);
}

export function compareTwoArrays(oldArray: any[], newArray: any[]) {
  const oldMap = new Map();

  oldArray.forEach((item) => {
    const key = item.id || item;
    oldMap.set(key, item);
  });

  const valuesThatDisappeared = [];
  const objectsThatChanged: any[] = [];
  const newObjects: any[] = [];

  newArray.forEach((item) => {
    const key = item.id || item;
    const oldItem = oldMap.get(key);

    if (oldItem) {
      if (!objectsAreEqual(item, oldItem)) {
        objectsThatChanged.push(item);
      }
      oldMap.delete(key);
    } else {
      newObjects.push(item);
    }
  });

  valuesThatDisappeared.push(...(oldMap.values() as any));

  return {
    valuesThatDisappeared,
    objectsThatChanged,
    newObjects,
  };
}
