import CalendarBase from '../../base';

class Calendar extends CalendarBase {
    static template = '<div></div>';
}

describe('buildMonthMatrix', () => {
    test('fills the start of January with dates from the previous December', () => {
        const calendar = new Calendar();
        const matrix = calendar.buildMonthMatrix(2025, 1, true);
        expect(matrix[0][2].date).toEqual(new Date(2024, 11, 31));
        expect(matrix[0][2].currentMonth).toBe(false);
        expect(matrix[0][3].date).toEqual(new Date(2025, 0, 1));
    });

    test('fills the end of December with dates from the following January', () => {
        const calendar = new Calendar();
        const matrix = calendar.buildMonthMatrix(2024, 12, true);
        expect(matrix[4][2].date).toEqual(new Date(2024, 11, 31));
        expect(matrix[4][3].date).toEqual(new Date(2025, 0, 1));
        expect(matrix[4][3].currentMonth).toBe(false);
    });
});
