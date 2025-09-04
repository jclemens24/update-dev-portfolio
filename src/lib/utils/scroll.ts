/**
 * Scroll Management Utilities
 *
 * This module provides comprehensive scroll management for complex layouts:
 *
 * 1. **Nested Scroll Context Management**: Prevents multiple scrollbars in nested layouts
 * 2. **Horizontal Table Scrolling**: Convert wheel events to horizontal scrolling
 * 3. **Scroll Propagation Control**: Prevent parent scrolling when child can still scroll
 * 4. **Flexible Scroll Areas**: Easy-to-use scroll container management
 *
 * Best Practices:
 * - Use `scrollArea` action on main content containers
 * - Use `horizontalTableScroll` for data tables that need horizontal scrolling
 * - Apply `scroll-contained` class to prevent overscroll propagation
 * - Use appropriate CSS classes: `.table-scroll-container`, `.scroll-area-*`
 *
 * Example Usage:
 * ```svelte
 * <!-- Main content area with vertical scrolling -->
 * <div use:scrollArea={{ direction: 'vertical', preventPropagation: true }}>
 *   <!-- Content -->
 * </div>
 *
 * <!-- Table with horizontal wheel scrolling -->
 * <div class="table-scroll-container" use:horizontalTableScroll={{ speed: 0.5 }}>
 *   <table><!-- Table content --></table>
 * </div>
 * ```
 */

export interface ScrollConfig {
	preventDefault?: boolean;
	stopPropagation?: boolean;
	horizontal?: boolean;
	vertical?: boolean;
	speed?: number;
}

/**
 * Creates a horizontal scroll handler for containers
 * @param element - The container element
 * @param config - Scroll configuration
 * @returns Cleanup function
 */
export function createHorizontalScrollHandler(
	element: HTMLElement,
	config: ScrollConfig = {}
): () => void {
	const { preventDefault = true, stopPropagation = true, speed = 1, horizontal = true } = config;

	const handleWheel = (event: WheelEvent) => {
		// Only handle when hovering over this specific element
		if (!element.contains(event.target as Node)) return;

		if (horizontal && event.deltaY !== 0) {
			if (preventDefault) event.preventDefault();
			if (stopPropagation) event.stopPropagation();

			// Convert vertical wheel to horizontal scroll
			element.scrollLeft += event.deltaY * speed;
		}
	};

	// Add event listener with passive: false to allow preventDefault
	element.addEventListener('wheel', handleWheel, { passive: false });

	// Return cleanup function
	return () => {
		element.removeEventListener('wheel', handleWheel);
	};
}

/**
 * Prevents scroll propagation to parent elements
 * @param element - The element to contain scrolling
 * @returns Cleanup function
 */
export function preventScrollPropagation(element: HTMLElement): () => void {
	const handleWheel = (event: WheelEvent) => {
		const { scrollTop, scrollHeight, clientHeight, scrollLeft, scrollWidth, clientWidth } = element;

		// Check if scrolling vertically
		if (event.deltaY !== 0) {
			const isAtTop = scrollTop === 0;
			const isAtBottom = scrollTop + clientHeight >= scrollHeight - 1;
			const isScrollingUp = event.deltaY < 0;
			const isScrollingDown = event.deltaY > 0;

			// Prevent propagation if we can still scroll in this direction
			if ((isScrollingUp && !isAtTop) || (isScrollingDown && !isAtBottom)) {
				event.stopPropagation();
			}
		}

		// Check if scrolling horizontally
		if (event.deltaX !== 0) {
			const isAtLeft = scrollLeft === 0;
			const isAtRight = scrollLeft + clientWidth >= scrollWidth - 1;
			const isScrollingLeft = event.deltaX < 0;
			const isScrollingRight = event.deltaX > 0;

			// Prevent propagation if we can still scroll in this direction
			if ((isScrollingLeft && !isAtLeft) || (isScrollingRight && !isAtRight)) {
				event.stopPropagation();
			}
		}
	};

	element.addEventListener('wheel', handleWheel, { passive: true });

	return () => {
		element.removeEventListener('wheel', handleWheel);
	};
}

/**
 * Creates a scroll area with proper overflow management
 * @param element - The scroll container
 * @param options - Configuration options
 * @returns Cleanup function
 */
export function createScrollArea(
	element: HTMLElement,
	options: {
		direction?: 'vertical' | 'horizontal' | 'both';
		preventPropagation?: boolean;
	} = {}
): () => void {
	const { direction = 'vertical', preventPropagation = true } = options;

	// Apply CSS classes based on direction
	element.classList.remove(
		'overflow-auto',
		'overflow-x-auto',
		'overflow-y-auto',
		'overflow-hidden'
	);

	switch (direction) {
		case 'vertical':
			element.classList.add('overflow-y-auto', 'overflow-x-hidden');
			break;
		case 'horizontal':
			element.classList.add('overflow-x-auto', 'overflow-y-hidden');
			break;
		case 'both':
			element.classList.add('overflow-auto');
			break;
	}

	let cleanup: (() => void) | null = null;

	if (preventPropagation) {
		cleanup = preventScrollPropagation(element);
	}

	return () => {
		if (cleanup) cleanup();
	};
}

/**
 * Svelte action for horizontal table scrolling
 */
export function horizontalTableScroll(element: HTMLElement, config: ScrollConfig = {}) {
	const cleanup = createHorizontalScrollHandler(element, {
		speed: 0.5, // Slower speed for better control
		...config
	});

	return {
		destroy: cleanup
	};
}

/**
 * Svelte action for scroll area management
 */
export function scrollArea(
	element: HTMLElement,
	options: {
		direction?: 'vertical' | 'horizontal' | 'both';
		preventPropagation?: boolean;
	} = {}
) {
	const cleanup = createScrollArea(element, options);

	return {
		destroy: cleanup
	};
}
