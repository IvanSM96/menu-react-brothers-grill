const getParam = (name, defaultValue = true) => {
  const params = new URLSearchParams(window.location.search);
  const value = params.get(name);
  if (value === null) return defaultValue;
  return value !== "0";
};
