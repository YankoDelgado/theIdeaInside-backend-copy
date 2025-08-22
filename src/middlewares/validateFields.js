const validateFields = (requiredFields = [], source = 'body') => {
  return (req, res, next) => {
    const data = req[source];


    if (!data || typeof data !== 'object') {
      return res.status(400).json({ error: `No se encontró información en ${source}` });
    }

    for (const field of requiredFields) {
      if (data[field] === undefined || data[field] === null || data[field] === '') {
        return res.status(400).json({ error: `Campos faltantes requeridos` });
      }
    }

    next();
  };
};

module.exports = validateFields;
