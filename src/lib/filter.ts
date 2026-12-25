/**
 * Filter a list of items by text match, hiding non-matches.
 * When autoSelect is true (default), clears selection and selects the first match.
 * Used by both Combobox and Listbox.
 */
export function filterItems(
  value: string,
  items: NodeListOf<HTMLElement> | HTMLElement[],
  showAll?: boolean,
  autoSelect = true,
) {
  const query = value.toLowerCase();
  let hit = false;
  for (const item of items) {
    const match = item.textContent!.toLowerCase().includes(query);
    if (autoSelect) {
      item.role = 'option';
      item.removeAttribute('selected');
    }
    item.style.display = showAll || match ? '' : 'none';
    if (autoSelect && match && !hit) {
      item.toggleAttribute('selected', true);
      hit = true;
    }
  }
}
