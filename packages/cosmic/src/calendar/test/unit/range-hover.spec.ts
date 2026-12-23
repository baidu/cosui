import Calendar from '../../pc';

describe('PC calendar range preview', () => {
    function startRange() {
        const calendar = new Calendar({data: {type: 'range'}});
        calendar.setControlDate([{year: 2025, month: 5}, {year: 2025, month: 6}]);
        const days = () => calendar.data.get('_calendarMap')[0].monthMatrix[2];
        calendar.handleSelectRange(days()[0]);
        calendar.handleDayItemEntry(days()[3]);
        return {calendar, days};
    }

    test('leaving a completed range clears the temporary flags but keeps the selection', () => {
        const {calendar, days} = startRange();
        calendar.handleSelectRange(days()[3]);
        calendar.handleDayItemLeave();

        expect(days()[0].start).toBe(true);
        expect(days()[1].middle).toBe(true);
        expect(days()[3].end).toBe(true);
        expect(days()[1].hoverInRange).toBe(false);
        expect(days()[3].hoverEnd).toBe(false);
    });

    test.each(['leave', 'disabled'])('clears the preview on %s and preserves the start day', action => {
        const {calendar, days} = startRange();
        expect(days()[1].hoverInRange).toBe(true);
        expect(days()[3].hoverEnd).toBe(true);

        if (action === 'leave') {
            calendar.handleDayItemLeave();
        }
        else {
            calendar.handleDayItemEntry({...days()[4], disabled: true});
        }

        expect(days()[0].start).toBe(true);
        expect(days()[1].hoverInRange).toBe(false);
        expect(days()[3].hoverEnd).toBe(false);
        calendar.handleDayItemEntry(days()[2]);
        expect(days()[2].hoverEnd).toBe(true);
    });
});
