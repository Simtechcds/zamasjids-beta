
export const getCurrentDateKey = (): string => {
  const now = new Date();
  const day = now.getDate().toString().padStart(2, '0');
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
                     'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = monthNames[now.getMonth()];
  
  const dateKey = `${day} ${month}`;
  console.log('Generated date key:', dateKey);
  return dateKey;
};

// Alternative date key formats to try
export const getAlternateDateKeys = (): string[] => {
  const now = new Date();
  const day = now.getDate();
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
                     'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = monthNames[now.getMonth()];
  
  return [
    `${day.toString().padStart(2, '0')} ${month}`, // 10 Jul
    `${day} ${month}`, // 10 Jul
    `${month} ${day}`, // Jul 10
    `${month} ${day.toString().padStart(2, '0')}`, // Jul 10
    `${day}/${now.getMonth() + 1}`, // 10/7
    `${day.toString().padStart(2, '0')}/${(now.getMonth() + 1).toString().padStart(2, '0')}` // 10/07
  ];
};
