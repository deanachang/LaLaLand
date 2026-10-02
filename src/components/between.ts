// Turns "where is value between start and end" into a number from 0 to 1.
// Shared by Hero and Problem so it's only written once.
export function between(value: number, start: number, end: number) {
    let result = (value - start) / (end - start);
    if (result < 0) { result = 0; }
    if (result > 1) { result = 1; }
    return result;
}