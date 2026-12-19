# repository.py
from abc import ABC, abstractmethod
from typing import List, Optional
from ReaderData_mapper_overloading import ReaderFull, ReaderBrief

# абстрактный интерфейс репозитория
class ReaderRepository(ABC):

    @abstractmethod
    def read_all(self) -> List[ReaderFull]: ...

    @abstractmethod
    def get_by_id(self, client_id: int) -> Optional[ReaderFull]: ...

    @abstractmethod
    def get_k_n_short_list(self, k: int, n: int) -> List[ReaderBrief]: ...

    @abstractmethod
    def sort_by_last_name(self) -> None: ...

    @abstractmethod
    def add(self, reader: ReaderFull) -> int: ...

    @abstractmethod
    def replace(self, client_id: int, reader: ReaderFull) -> bool: ...

    @abstractmethod
    def delete(self, client_id: int) -> bool: ...

    @abstractmethod
    def get_count(self) -> int: ...

#универсальный адаптер
class ReaderRepositoryAdapter(ReaderRepository):

    def __init__(self, impl):
        self._impl = impl
        #self._data = impl._data

    def _load(self) -> None:
        return self._impl._load()

    def _save(self) -> None:
            return self._impl._save()

    def read_all(self) -> List[ReaderFull]:
        return self._impl.read_all()

    def get_by_id(self, client_id: int) -> Optional[ReaderFull]:
        return self._impl.get_by_id(client_id)

    def get_k_n_short_list(self, k: int, n: int) -> List[ReaderBrief]:
        return self._impl.get_k_n_short_list(k, n)

    def add(self, reader: ReaderFull) -> int:
        return self._impl.add(reader)

    def replace(self, client_id: int, reader: ReaderFull) -> bool:
        return self._impl.replace(client_id, reader)

    def delete(self, client_id: int) -> bool:
        return self._impl.delete(client_id)

    def get_count(self) -> int:
        return self._impl.get_count()

    def _next_id(self) -> int:
        if not self._data:
            return 1
        return max(item["client_id"] for item in self._data) + 1

    def sort_by_last_name(self):
        return self._impl.sort_by_last_name()

    @staticmethod
    def _to_dict(reader: ReaderFull) -> dict:
        return {
            "client_id": reader.client_id,
             "last_name": reader.last_name,
            "first_name": reader.first_name,
            "sur_name": reader.sur_name,
            "address": reader.address,
            "phone_number": reader.phone_number,
        }

    @staticmethod
    def _to_brief(reader: ReaderFull) -> ReaderBrief:
        return ReaderBrief(
            last_name=reader.last_name,
            first_name=reader.first_name,
            sur_name=reader.sur_name,
        )
    
# Маппер для переноса репозиториев
class ReaderRepositoryMapper:
    @staticmethod
    def copy(src: ReaderRepository, dst: ReaderRepository) -> None:
        for reader in src.read_all():
            dst.add(reader)