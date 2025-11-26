/**
 * WeatherDisplay Component Tests
 *
 * Comprehensive test suite for the WeatherDisplay component
 * Tests cover initialization, rendering, updates, and cleanup
 */

import { WeatherDisplay } from '../src/WeatherDisplay.js';

/**
 * Test Suite: WeatherDisplay Component
 */
describe('WeatherDisplay', () => {
    let container;

    // Setup: Create a fresh container before each test
    beforeEach(() => {
        container = document.createElement('div');
        document.body.appendChild(container);
    });

    // Teardown: Clean up after each test
    afterEach(() => {
        if (container && container.parentNode) {
            container.parentNode.removeChild(container);
        }
        container = null;
    });

    /**
     * Test Case 1: Constructor - Default Values
     * Verifies that the component initializes with correct default values
     */
    describe('Constructor - Default Values', () => {
        test('should initialize with temperature 0 when no options provided', () => {
            const weatherDisplay = new WeatherDisplay();
            expect(weatherDisplay.temperature).toBe(0);
        });

        test('should initialize with unit "C" (Celsius) when no options provided', () => {
            const weatherDisplay = new WeatherDisplay();
            expect(weatherDisplay.unit).toBe('C');
        });

        test('should initialize with null element reference', () => {
            const weatherDisplay = new WeatherDisplay();
            expect(weatherDisplay.element).toBeNull();
        });

        test('should handle empty options object', () => {
            const weatherDisplay = new WeatherDisplay({});
            expect(weatherDisplay.temperature).toBe(0);
            expect(weatherDisplay.unit).toBe('C');
        });
    });

    /**
     * Test Case 2: Constructor - Custom Values
     * Verifies that the component correctly accepts and stores custom configuration
     */
    describe('Constructor - Custom Values', () => {
        test('should initialize with custom temperature value', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 25 });
            expect(weatherDisplay.temperature).toBe(25);
        });

        test('should initialize with custom unit "F" (Fahrenheit)', () => {
            const weatherDisplay = new WeatherDisplay({ unit: 'F' });
            expect(weatherDisplay.unit).toBe('F');
        });

        test('should initialize with both custom temperature and unit', () => {
            const weatherDisplay = new WeatherDisplay({
                temperature: 72,
                unit: 'F'
            });
            expect(weatherDisplay.temperature).toBe(72);
            expect(weatherDisplay.unit).toBe('F');
        });

        test('should handle negative temperature values', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: -10 });
            expect(weatherDisplay.temperature).toBe(-10);
        });

        test('should handle decimal temperature values', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 23.5 });
            expect(weatherDisplay.temperature).toBe(23.5);
        });
    });

    /**
     * Test Case 3: setTemperature Method
     * Verifies that temperature updates work correctly
     */
    describe('setTemperature Method', () => {
        test('should update temperature value', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 20 });
            weatherDisplay.setTemperature(25);
            expect(weatherDisplay.temperature).toBe(25);
        });

        test('should update temperature to negative value', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 20 });
            weatherDisplay.setTemperature(-5);
            expect(weatherDisplay.temperature).toBe(-5);
        });

        test('should update temperature to zero', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 20 });
            weatherDisplay.setTemperature(0);
            expect(weatherDisplay.temperature).toBe(0);
        });

        test('should re-render when element is already set', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 20 });
            weatherDisplay.render(container);

            // Verify initial render
            expect(container.querySelector('.temp-value').textContent).toBe('20');

            // Update temperature
            weatherDisplay.setTemperature(30);

            // Verify re-render
            expect(container.querySelector('.temp-value').textContent).toBe('30');
        });

        test('should not throw error when element is not set', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 20 });
            expect(() => {
                weatherDisplay.setTemperature(25);
            }).not.toThrow();
        });
    });

    /**
     * Test Case 4: render Method - Error Handling
     * Verifies that render throws appropriate errors
     */
    describe('render Method - Error Handling', () => {
        test('should throw error when no container is provided and element is null', () => {
            const weatherDisplay = new WeatherDisplay();
            expect(() => {
                weatherDisplay.render();
            }).toThrow('No container element provided for rendering');
        });

        test('should throw error with exact message', () => {
            const weatherDisplay = new WeatherDisplay();
            expect(() => {
                weatherDisplay.render();
            }).toThrow(Error);
        });
    });

    /**
     * Test Case 5: render Method - Successful Rendering
     * Verifies that the component renders correct HTML structure
     */
    describe('render Method - HTML Output', () => {
        test('should create weather-display container div', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 20 });
            weatherDisplay.render(container);

            const weatherDiv = container.querySelector('.weather-display');
            expect(weatherDiv).not.toBeNull();
        });

        test('should create temperature div', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 20 });
            weatherDisplay.render(container);

            const tempDiv = container.querySelector('.temperature');
            expect(tempDiv).not.toBeNull();
        });

        test('should display correct temperature value', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 25 });
            weatherDisplay.render(container);

            const tempValue = container.querySelector('.temp-value');
            expect(tempValue.textContent).toBe('25');
        });

        test('should display correct unit', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 25, unit: 'C' });
            weatherDisplay.render(container);

            const tempUnit = container.querySelector('.temp-unit');
            expect(tempUnit.innerHTML).toContain('&deg;C');
        });

        test('should display Fahrenheit unit correctly', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 72, unit: 'F' });
            weatherDisplay.render(container);

            const tempUnit = container.querySelector('.temp-unit');
            expect(tempUnit.innerHTML).toContain('&deg;F');
        });

        test('should return the container element', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 20 });
            const returnedElement = weatherDisplay.render(container);

            expect(returnedElement).toBe(container);
        });

        test('should store element reference after rendering', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 20 });
            weatherDisplay.render(container);

            expect(weatherDisplay.element).toBe(container);
        });

        test('should render negative temperature correctly', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: -10 });
            weatherDisplay.render(container);

            const tempValue = container.querySelector('.temp-value');
            expect(tempValue.textContent).toBe('-10');
        });

        test('should render decimal temperature correctly', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 23.5 });
            weatherDisplay.render(container);

            const tempValue = container.querySelector('.temp-value');
            expect(tempValue.textContent).toBe('23.5');
        });
    });

    /**
     * Test Case 6: render Method - Multiple Renders
     * Verifies that component can be re-rendered correctly
     */
    describe('render Method - Re-rendering', () => {
        test('should use stored element on subsequent renders without container argument', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 20 });

            // Initial render with container
            weatherDisplay.render(container);
            expect(container.querySelector('.temp-value').textContent).toBe('20');

            // Update temperature and re-render without passing container
            weatherDisplay.temperature = 30;
            weatherDisplay.render();
            expect(container.querySelector('.temp-value').textContent).toBe('30');
        });

        test('should update element reference when new container is provided', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 20 });
            const newContainer = document.createElement('div');
            document.body.appendChild(newContainer);

            // Initial render
            weatherDisplay.render(container);
            expect(weatherDisplay.element).toBe(container);

            // Render to new container
            weatherDisplay.render(newContainer);
            expect(weatherDisplay.element).toBe(newContainer);

            // Cleanup
            document.body.removeChild(newContainer);
        });

        test('should replace previous content on re-render', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 20 });
            weatherDisplay.render(container);

            // Add extra content
            const extraDiv = document.createElement('div');
            extraDiv.className = 'extra-content';
            container.appendChild(extraDiv);

            // Re-render
            weatherDisplay.render();

            // Extra content should be removed
            expect(container.querySelector('.extra-content')).toBeNull();
        });
    });

    /**
     * Test Case 7: destroy Method
     * Verifies that cleanup works correctly
     */
    describe('destroy Method', () => {
        test('should clear innerHTML of element', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 20 });
            weatherDisplay.render(container);

            // Verify content exists
            expect(container.innerHTML).not.toBe('');

            // Destroy
            weatherDisplay.destroy();

            // Verify content is cleared
            expect(container.innerHTML).toBe('');
        });

        test('should set element reference to null', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 20 });
            weatherDisplay.render(container);

            expect(weatherDisplay.element).not.toBeNull();

            weatherDisplay.destroy();

            expect(weatherDisplay.element).toBeNull();
        });

        test('should not throw error when called without prior rendering', () => {
            const weatherDisplay = new WeatherDisplay();
            expect(() => {
                weatherDisplay.destroy();
            }).not.toThrow();
        });

        test('should not throw error when called multiple times', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 20 });
            weatherDisplay.render(container);

            expect(() => {
                weatherDisplay.destroy();
                weatherDisplay.destroy();
                weatherDisplay.destroy();
            }).not.toThrow();
        });

        test('should preserve temperature and unit values', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 25, unit: 'F' });
            weatherDisplay.render(container);
            weatherDisplay.destroy();

            expect(weatherDisplay.temperature).toBe(25);
            expect(weatherDisplay.unit).toBe('F');
        });
    });

    /**
     * Test Case 8: Integration Tests
     * Verifies complete workflows and component lifecycle
     */
    describe('Integration Tests', () => {
        test('should support complete lifecycle: create, render, update, destroy', () => {
            // Create
            const weatherDisplay = new WeatherDisplay({ temperature: 20, unit: 'C' });
            expect(weatherDisplay.temperature).toBe(20);

            // Render
            weatherDisplay.render(container);
            expect(container.querySelector('.temp-value').textContent).toBe('20');

            // Update
            weatherDisplay.setTemperature(25);
            expect(container.querySelector('.temp-value').textContent).toBe('25');

            // Destroy
            weatherDisplay.destroy();
            expect(container.innerHTML).toBe('');
            expect(weatherDisplay.element).toBeNull();
        });

        test('should support re-rendering after destroy', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 20 });

            // First lifecycle
            weatherDisplay.render(container);
            weatherDisplay.destroy();

            // Second lifecycle
            weatherDisplay.render(container);
            expect(container.querySelector('.temp-value').textContent).toBe('20');
        });

        test('should handle rapid temperature updates', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 0 });
            weatherDisplay.render(container);

            for (let i = 1; i <= 10; i++) {
                weatherDisplay.setTemperature(i * 5);
                expect(container.querySelector('.temp-value').textContent).toBe(String(i * 5));
            }
        });

        test('should work with different container types', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 20 });

            // Try with div
            const divContainer = document.createElement('div');
            document.body.appendChild(divContainer);
            weatherDisplay.render(divContainer);
            expect(divContainer.querySelector('.temp-value')).not.toBeNull();

            // Try with section
            const sectionContainer = document.createElement('section');
            document.body.appendChild(sectionContainer);
            weatherDisplay.render(sectionContainer);
            expect(sectionContainer.querySelector('.temp-value')).not.toBeNull();

            // Cleanup
            document.body.removeChild(divContainer);
            document.body.removeChild(sectionContainer);
        });
    });

    /**
     * Test Case 9: Edge Cases
     * Verifies handling of unusual or boundary conditions
     */
    describe('Edge Cases', () => {
        test('should handle very large temperature values', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 999999 });
            weatherDisplay.render(container);
            expect(container.querySelector('.temp-value').textContent).toBe('999999');
        });

        test('should handle very small temperature values', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: -273.15 });
            weatherDisplay.render(container);
            expect(container.querySelector('.temp-value').textContent).toBe('-273.15');
        });

        test('should handle temperature value of 0', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 0 });
            weatherDisplay.render(container);
            expect(container.querySelector('.temp-value').textContent).toBe('0');
        });

        test('should handle unusual unit values', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 20, unit: 'K' });
            weatherDisplay.render(container);
            expect(container.querySelector('.temp-unit').innerHTML).toContain('&deg;K');
        });

        test('should handle empty string as unit', () => {
            const weatherDisplay = new WeatherDisplay({ temperature: 20, unit: '' });
            weatherDisplay.render(container);
            expect(container.querySelector('.temp-unit').innerHTML).toContain('&deg;');
        });
    });
});
