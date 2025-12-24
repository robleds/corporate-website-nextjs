export interface UseSavingsProps {
  electricityBillValue: number;
}

const useSavings = ({ electricityBillValue }: UseSavingsProps) => {
  const energyCost = 0.92;
  const powerPlantGeneration = 13340900;

  const getSavingAmount = () => {
    const desconto = 0.13;

    const saving =
      energyCost * (electricityBillValue * 12 - 1000) * desconto * 1.05;

    const valueToConsider = saving > 0 ? saving : 0;

    return valueToConsider;
  };

  const getCO2Saving = () => {
    const consumption = electricityBillValue / energyCost;

    const CO2Saving = ((consumption * 2754) / powerPlantGeneration) * 1000;

    return CO2Saving;
  };

  const getTreeSaving = () => {
    const consumption = electricityBillValue / energyCost;

    const treeSaving = (consumption * 1642) / powerPlantGeneration;

    return Math.ceil(treeSaving);
  };

  return {
    getCO2Saving,
    getTreeSaving,
    getSavingAmount,
  };
};

export default useSavings;
