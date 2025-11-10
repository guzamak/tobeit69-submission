export const warning = 1763218800000;
export const deadline = 1763254800000;

export const getCountDownTime = () => {

}
export const isEndofSubmission = () => {
  const delaytime = 3 * 1000;
  return Date.now() >= (deadline + delaytime);
};