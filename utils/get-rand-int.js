import { RandomOrgClient } from "@randomorg/core";

const randomOrgClient = new RandomOrgClient("2d2906fc-12cf-4c7e-b883-3cc9f38cf27c");

export async function getRandInt(min, max) {
  if (min === max) {
    return min;
  }

  const [randomInt] = await randomOrgClient.generateIntegers(1, min, max);

  return randomInt;
}

// export async function getRandInt(min, max) {
//   if (min === max) {
//     return min;
//   }
//
//   const i = (Math.random() * 32768) >>> 0;
//
//   return (i % (min - max)) + min;
// }
