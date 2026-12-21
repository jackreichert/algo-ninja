def ticket_loop(tickets: list[list[str]]) -> list[str]:
    graph: dict[str, list[str]] = {}
    for src, dst in tickets:
        graph.setdefault(src, []).append(dst)
    for dests in graph.values():
        dests.sort()
    route: list[str] = []

    def fly(airport: str) -> None:
        dests = graph.get(airport, [])
        while dests:
            fly(dests.pop(0))
        route.append(airport)

    fly("JFK")
    route.reverse()
    return route
