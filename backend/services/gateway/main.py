from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pathlib import Path
import importlib.util
import sys

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def _load_route_modules(route_dir: Path):
    for path in sorted(route_dir.glob("*.py")):
        if path.name.startswith("_"):
            continue

        module_name = f"gateway_route_{path.stem}"
        spec = importlib.util.spec_from_file_location(module_name, path)
        if spec and spec.loader:
            module = importlib.util.module_from_spec(spec)
            sys.modules[module_name] = module
            spec.loader.exec_module(module)
            yield module


route_directory = Path(__file__).resolve().parent / "routes"
for route_module in _load_route_modules(route_directory):
    router = getattr(route_module, "router", None) or getattr(route_module, "api_router", None)
    if router is not None:
        app.include_router(router)




