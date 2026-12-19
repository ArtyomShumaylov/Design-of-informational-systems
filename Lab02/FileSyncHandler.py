import time
import json
import yaml
from watchdog.observers import Observer
from watchdog.events import FileSystemEventHandler


class FileSyncHandler(FileSystemEventHandler):
    def __init__(self, json_path: str, yaml_path: str):
        self.json_path = json_path
        self.yaml_path = yaml_path
        self._is_syncing = False  # защита от рекурсии

    def on_modified(self, event):
        if self._is_syncing or event.is_directory:
            return

        # watchdog иногда срабатывает дважды на одно изменение — игнорируем временные файлы
        src = event.src_path
        if src.endswith(('.tmp', '.swp', '~')):
            return

        if src.endswith('readers.json'):
            self._sync_json_to_yaml()
        elif src.endswith('readers.yaml'):
            self._sync_yaml_to_json()

    def _sync_json_to_yaml(self):
        self._is_syncing = True
        try:
            with open(self.json_path, 'r', encoding='utf-8') as f:
                data = json.load(f)
            with open(self.yaml_path, 'w', encoding='utf-8') as f:
                yaml.safe_dump(data, f, allow_unicode=True, sort_keys=False)
        except Exception as e:
            print(f"[watcher] Ошибка синхронизации json->yaml: {e}")
        finally:
            self._is_syncing = False

    def _sync_yaml_to_json(self):
        self._is_syncing = True
        try:
            with open(self.yaml_path, 'r', encoding='utf-8') as f:
                data = yaml.safe_load(f)
            with open(self.json_path, 'w', encoding='utf-8') as f:
                json.dump(data, f, ensure_ascii=False, indent=4)
        except Exception as e:
            print(f"[watcher] Ошибка синхронизации yaml->json: {e}")
        finally:
            self._is_syncing = False


def start_file_watcher(json_path: str = "readers.json",
                       yaml_path: str = "readers.yaml"):
    """Запускает наблюдателя за файлами. Блокирует поток."""
    handler = FileSyncHandler(json_path, yaml_path)
    observer = Observer()
    observer.schedule(handler, path='.', recursive=False)
    observer.start()
    print(f"[watcher] Запущен мониторинг: {json_path} <-> {yaml_path}")
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        observer.stop()
    observer.join()