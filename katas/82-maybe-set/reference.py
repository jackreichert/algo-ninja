class MaybeSet:
    def __init__(self, bits: int) -> None:
        if type(bits) is not int or bits < 1:
            raise ValueError("bits")
        self.bits = bits
        self.slots = [False] * bits

    def _indexes(self, text: str) -> tuple[int, int]:
        if not isinstance(text, str):
            raise ValueError("text")
        h1 = 2166136261
        h2 = 0
        for char in text:
            code = ord(char)
            h1 = ((h1 ^ code) * 16777619) & 0xFFFFFFFF
            h2 = (h2 * 131 + code) & 0xFFFFFFFF
        return h1 % self.bits, h2 % self.bits

    def add(self, text: str) -> None:
        left, right = self._indexes(text)
        self.slots[left] = True
        self.slots[right] = True

    def might_contain(self, text: str) -> bool:
        left, right = self._indexes(text)
        # A clear slot means this text was never added. A set slot only means some text hashed there.
        return self.slots[left] and self.slots[right]
