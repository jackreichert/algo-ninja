function isAlnum(char) {
  return /^[\p{L}\p{N}]$/u.test(char);
}

// text[i] is one UTF-16 unit. A letter can be two units, so the walk steps by code point.
function nextStart(text, index) {
  const code = text.charCodeAt(index);
  if (code >= 0xd800 && code <= 0xdbff && index + 1 < text.length) {
    const trail = text.charCodeAt(index + 1);
    if (trail >= 0xdc00 && trail <= 0xdfff) {
      return index + 2;
    }
  }
  return index + 1;
}

function previousStart(text, index) {
  if (index <= 0) {
    return 0;
  }
  const unit = index - 1;
  const code = text.charCodeAt(unit);
  if (code >= 0xdc00 && code <= 0xdfff && unit > 0) {
    const lead = text.charCodeAt(unit - 1);
    if (lead >= 0xd800 && lead <= 0xdbff) {
      return unit - 1;
    }
  }
  return unit;
}

function characterAt(text, index) {
  return text.slice(index, nextStart(text, index));
}

export function phrasePalindrome(text) {
  let lo = 0;
  let hi = previousStart(text, text.length);
  while (lo < hi) {
    while (lo < hi && !isAlnum(characterAt(text, lo))) {
      lo = nextStart(text, lo);
    }
    while (lo < hi && !isAlnum(characterAt(text, hi))) {
      hi = previousStart(text, hi);
    }
    if (lo >= hi) {
      break;
    }
    if (characterAt(text, lo).toLowerCase() !== characterAt(text, hi).toLowerCase()) {
      return false;
    }
    lo = nextStart(text, lo);
    hi = previousStart(text, hi);
  }
  return true;
}
