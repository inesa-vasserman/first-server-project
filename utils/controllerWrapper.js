export function controllerWrapper(fn) {
  return async function (req, res) {
    try {
      await fn(req, res);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
}