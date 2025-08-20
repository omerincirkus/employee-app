export function search(list, q){
  if(!q) return list;
  const s = q.toLowerCase();
  return list.filter(e =>
    [e.firstName, e.lastName, e.email, e.phone]
      .some(v => String(v).toLowerCase().includes(s))
  );
}
export function paginate(items, page, perPage){
  const total = items.length;
  const start = (page-1)*perPage;
  return { total, items: items.slice(start, start+perPage) };
}
