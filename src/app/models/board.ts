/**
 * Board Interface
 *
 * This defines the structure of a Board object.
 * In TypeScript, we use interfaces for type safety.
 * In Angular, this ensures type checking at compile time.
 */
export interface Board {
  id: string;
  title: string;
  color: string;
  isStarred: boolean;
}

/**
 * Available colors for boards
 * These match your React version for consistency
 */
export const BOARD_COLORS = [
  '#FF6B6B', // Red
  '#4ECDC4', // Teal
  '#45B7D1', // Blue
  '#FFA07A', // Light Salmon
  '#98D8C8', // Mint
  '#F7DC6F', // Yellow
  '#BB8FCE', // Purple
  '#85C1E2', // Sky Blue
];

/**
 * Initial boards for the app
 * This is sample data to get started
 */
export const INITIAL_BOARDS: Board[] = [
  {
    id: '1',
    title: 'Project Alpha',
    color: '#FF6B6B',
    isStarred: true,
  },
  {
    id: '2',
    title: 'Marketing Campaign',
    color: '#4ECDC4',
    isStarred: false,
  },
  {
    id: '3',
    title: 'Q4 Planning',
    color: '#45B7D1',
    isStarred: true,
  },
  {
    id: '4',
    title: 'Bug Fixes',
    color: '#FFA07A',
    isStarred: false,
  },
];
