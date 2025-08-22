const responseError = (error) => {
  return { ok: false, data: null, error: error };
};

const responseSuccess = (data) => {
  return { ok: true, data: data, error: null };
};

module.exports = {
  responseError,
  responseSuccess
};
