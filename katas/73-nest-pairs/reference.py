def nest_pairs(pairs: int) -> list[str]:
    if pairs < 0:
        raise ValueError("negative")
    built: list[str] = []

    def walk(opener: int, closer: int, current: str) -> None:
        if opener == pairs and closer == pairs:
            built.append(current)
            return
        if opener < pairs:
            walk(opener + 1, closer, current + "(")
        # A closer is legal only while an opener is still unmatched.
        if closer < opener:
            walk(opener, closer + 1, current + ")")

    walk(0, 0, "")
    return built
