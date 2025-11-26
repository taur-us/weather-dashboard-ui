// WeatherDisplay Component
// A simple vanilla JavaScript component for displaying temperature data

class WeatherDisplay {
    /**
     * Creates a new WeatherDisplay instance
     * @param {Object} options - Configuration options
     * @param {number} options.temperature - Temperature value to display
     * @param {string} options.unit - Temperature unit ('C' or 'F'), defaults to 'C'
     */
    constructor(options = {}) {
        this.temperature = options.temperature || 0;
        this.unit = options.unit || 'C';
        this.element = null;
    }

    /**
     * Sets the temperature value
     * @param {number} temperature - New temperature value
     */
    setTemperature(temperature) {
        this.temperature = temperature;
        if (this.element) {
            this.render();
        }
    }

    /**
     * Renders the weather display to a DOM element
     * @param {HTMLElement} container - DOM element to render into
     * @returns {HTMLElement} The rendered element
     */
    render(container) {
        if (container) {
            this.element = container;
        }

        if (!this.element) {
            throw new Error('No container element provided for rendering');
        }

        // Create the display HTML
        this.element.innerHTML = `
            <div class="weather-display">
                <div class="temperature">
                    <span class="temp-value">${this.temperature}</span>
                    <span class="temp-unit">&deg;${this.unit}</span>
                </div>
            </div>
        `;

        return this.element;
    }

    /**
     * Destroys the component and cleans up
     */
    destroy() {
        if (this.element) {
            this.element.innerHTML = '';
            this.element = null;
        }
    }
}

export { WeatherDisplay };
