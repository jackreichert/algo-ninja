def phrase_palindrome(text: str) -> bool:
    lo, hi = 0, len(text) - 1
    while lo < hi:
        while lo < hi and not text[lo].isalnum():
            lo += 1
        while lo < hi and not text[hi].isalnum():
            hi -= 1
        if text[lo].lower() != text[hi].lower():
            return False
        lo += 1
        hi -= 1
    return True
