const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmployee(emp, existing, {editingId} = {}) {
  const errors = {};
  if (!emp.firstName?.trim()) errors.firstName = 'Required';
  if (!emp.lastName?.trim()) errors.lastName = 'Required';
  if (!emp.dob) errors.dob = 'Required';
  if (!emp.doe) errors.doe = 'Required';
  if (!emp.email) errors.email = 'Required';
  else if (!EMAIL.test(emp.email)) errors.email = 'Invalid email';
  if (!emp.department) errors.department = 'Required';
  if (!emp.position) errors.position = 'Required';

  const clash = existing.find(e => e.email?.toLowerCase() === emp.email?.toLowerCase() && e.id !== editingId);
  if (clash) errors.email = 'Email must be unique';

  if (emp.dob && emp.doe && new Date(emp.doe) <= new Date(emp.dob)) {
    errors.doe = 'Employment must be after birth date';
  }
  return errors;
}
