import Calendar from '../../pc';

describe('initial PC range calendar', () => {
    function createRange(value: Date[]) {
        return new Calendar({data: {type: 'range', value}});
    }

    test('an empty selection still opens both panels', () => {
        const calendar = createRange([]);
        expect(calendar.data.get('_calendarMap')).toHaveLength(2);
    });

    test('a pending December start opens January and keeps the start selected', () => {
        const start = new Date(2025, 11, 31);
        const calendar = createRange([start]);
        expect(calendar.data.get('_calendarMap')).toMatchObject([
            {year: 2025, month: 12},
            {year: 2026, month: 1}
        ]);
        expect(calendar.data.get('_selectedDate')).toMatchObject([{date: start, start: true}]);
    });

    test('a completed December range never creates a thirteenth month', () => {
        const calendar = createRange([new Date(2025, 11, 1), new Date(2025, 11, 31)]);
        expect(calendar.data.get('_calendarMap')[1]).toMatchObject({year: 2026, month: 1});
    });

    test('the same month in two years keeps both requested panels', () => {
        const calendar = createRange([new Date(2025, 1, 5), new Date(2026, 1, 7)]);
        expect(calendar.data.get('_calendarMap')[1]).toMatchObject({year: 2026, month: 2});
    });
});
