from ReaderData_mapper_overloading import ReaderFull
from Reader_rep_json import ReaderRepJson
from Reader_rep_yaml import ReaderRepYaml
from repository import ReaderRepositoryAdapter, ReaderRepositoryMapper
from DbConnection import DbConnection
from Reader_rep_db import ReaderRepDb
from Decorators_db import FilterSortDbDecorator
from Decorators_file import FilterSortFileDecorator
import threading
from FileSyncHandler import start_file_watcher

# docker run --name lab02-postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=lab02 -p 5432:5432 -d postgres:16


def main():
    watcher_thread = threading.Thread(
        target=start_file_watcher,
        args=("readers.json", "readers.yaml"),
        daemon=True,
    )
    watcher_thread.start()

    json_repo = ReaderRepositoryAdapter(ReaderRepJson("readers.json"))
    yaml_repo = ReaderRepositoryAdapter(ReaderRepYaml("readers.yaml"))

    r = ReaderFull(
        client_id=10,
        last_name="Иванов",
        first_name="Иван",
        sur_name="Иванович",
        address="Москва, Ленина 1",
        phone_number="+79990000001",
    )
    json_repo.add(r) 
                     
    ReaderRepositoryMapper.copy(json_repo, yaml_repo)

    conn = DbConnection()
    db_repo = ReaderRepositoryAdapter(ReaderRepDb(conn))
    db_repo.add(r)

    conn2 = DbConnection()
    print(f"Conn2 and conn: {conn2 is conn}")

    base_db_repo = ReaderRepDb(conn)
    decorated_db_repo = FilterSortDbDecorator(
        repo=base_db_repo,
        filter_fn=lambda reader: reader.last_name.startswith("И"),
        sort_key=lambda reader: reader.first_name
    )
    db_repo = ReaderRepositoryAdapter(decorated_db_repo)
    print("Количество Ивановых:", db_repo.get_count())
    
    try:
        while True:
            threading.Event().wait(1)
    except KeyboardInterrupt:
        print("\nЗавершение работы...")
    
    conn.close()


if __name__ == "__main__":
    main()