document.addEventListener('DOMContentLoaded', () => {
    const calculateBtn = document.getElementById('calculateBtn');
    const resetBtn = document.getElementById('resetBtn');

    const inputs = {
        initial: document.getElementById('initialOdometer'),
        final: document.getElementById('finalOdometer'),
        fuel: document.getElementById('fuelFilled'),
        price: document.getElementById('fuelPrice'),
        remaining: document.getElementById('currentFuel')
    };

    const displays = {
        mileage: document.getElementById('mileageVal'),
        cost: document.getElementById('costPerKmVal'),
        distance: document.getElementById('distanceVal'),
        range: document.getElementById('rangeVal')
    };

    function calculate() {
        const initial = parseFloat(inputs.initial.value) || 0;
        const final = parseFloat(inputs.final.value) || 0;
        const fuel = parseFloat(inputs.fuel.value) || 0;
        const price = parseFloat(inputs.price.value) || 0;
        const remaining = parseFloat(inputs.remaining.value) || 0;

        // Validation
        if (final <= initial) {
            alert('Final reading must be greater than initial reading.');
            return;
        }

        if (fuel <= 0) {
            alert('Fuel filled must be greater than zero.');
            return;
        }

        const distance = final - initial;
        const mileage = distance / fuel;
        const totalCost = fuel * price;
        const costPerKm = distance > 0 ? totalCost / distance : 0;
        const predictedRange = mileage * remaining;

        // Update UI with animation
        animateValue(displays.distance, distance, 1);
        animateValue(displays.mileage, mileage, 2);
        animateValue(displays.cost, costPerKm, 2);
        animateValue(displays.range, predictedRange, 1);
    }

    function animateValue(element, target, decimals) {
        const start = parseFloat(element.innerText) || 0;
        const duration = 1000;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Ease out cubic
            const ease = 1 - Math.pow(1 - progress, 3);
            const current = start + (target - start) * ease;
            
            element.innerText = current.toFixed(decimals);

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    function reset() {
        Object.values(inputs).forEach(input => input.value = '');
        Object.values(displays).forEach(display => display.innerText = display.id === 'distanceVal' || display.id === 'rangeVal' ? '0.0' : '0.00');
    }

    calculateBtn.addEventListener('click', calculate);
    resetBtn.addEventListener('click', reset);

    // Optional: Calculate on enter key
    Object.values(inputs).forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') calculate();
        });
    });
});
