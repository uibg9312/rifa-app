/**
 * Winner calculation algorithm — SuperEnalotto based
 * 
 * Maps extracted SuperEnalotto numbers to the raffle range 1-100.
 * Deterministic, publicly verifiable, non-manipulable.
 */

/** Calculate the winning ticket number from a SuperEnalotto extraction */
export function calculateWinner(
  superenalottoNumbers: number[],
  soldNumbers: number[]
): { winnerNumber: number; sourceIndex: number; sourceNumber: number } | null {
  const soldSet = new Set(soldNumbers);

  for (let i = 0; i < superenalottoNumbers.length; i++) {
    const rawNumber = superenalottoNumbers[i];
    const mappedNumber = (rawNumber % 100) + 1;

    if (soldSet.has(mappedNumber)) {
      return {
        winnerNumber: mappedNumber,
        sourceIndex: i,
        sourceNumber: rawNumber,
      };
    }
  }

  return null; // No sold number matched — should be extremely unlikely
}

/** Format the calculation for public display */
export function formatCalculation(sourceNumber: number, winnerNumber: number): string {
  return `(${sourceNumber} % 100) + 1 = ${winnerNumber}`;
}

/** Build verification URL for SuperEnalotto result */
export function buildVerificationUrl(drawDate: string): string {
  return `https://www.sisal.it/superenalotto/archivio-estrazioni?data=${drawDate}`;
}
