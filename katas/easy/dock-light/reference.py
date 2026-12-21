def dock_light(events: list[str]) -> str | None:
    # A listed word is legal in only one mode. A missing pair rejects.
    moves = {
        ("red", "arrive"): "amber",
        ("amber", "clear"): "green",
        ("green", "leave"): "red",
    }
    mode = "red"
    for event in events:
        if (mode, event) not in moves:
            return None
        mode = moves[(mode, event)]
    return mode
