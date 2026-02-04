function validateEvent(data) {
  if (!data.type) return false;

  if (data.type === "gift_event") {
    return (
      data.user_id &&
      data.username &&
      data.gift_id !== undefined
    );
  }

  if (data.type === "entry_event") {
    return (
      data.user_id &&
      data.username &&
      (data.entry_type === "normal" || data.entry_type === "premium")
    );
  }

  return false;
}

module.exports = validateEvent;
