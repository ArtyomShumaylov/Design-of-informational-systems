// работа с YAML
class YamlExporter {
   
    static _toYaml(readers) {
        let yaml = '';
        readers.forEach(reader => {
            yaml += `- id: ${reader.id}\n`;
            yaml += `  fio: "${reader.fio}"\n`;
            yaml += `  phone: "${reader.phone}"\n`;
            yaml += `  email: "${reader.email}"\n`;
            yaml += `  address: "${reader.address}"\n`;
            yaml += `  registrationDate: "${reader.registrationDate}"\n`;
        });
        return yaml;
    }

    static _parseYaml(yamlText) {
        const readers = [];
        const lines = yamlText.split('\n');
        let currentReader = null;

        lines.forEach(line => {
            const trimmed = line.trim();
            
            if (trimmed.startsWith('- id:')) {
                if (currentReader) readers.push(currentReader);
                currentReader = { id: parseInt(trimmed.split(':')[1].trim()) };
            } else if (currentReader && trimmed.includes(':')) {
                const [key, ...valueParts] = trimmed.split(':');
                const value = valueParts.join(':').trim().replace(/^"|"$/g, '');
                currentReader[key.trim()] = value;
            }
        });

        if (currentReader) readers.push(currentReader);
        return readers;
    }

    static exportToFile(readers, filename = 'readers.yaml') {
        const yaml = this._toYaml(readers);
        const blob = new Blob([yaml], { type: 'text/yaml' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();

        URL.revokeObjectURL(url);
    }

    static importFromFile(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = (event) => {
                try {
                    const data = this._parseYaml(event.target.result);
                    resolve(data);
                } catch (error) {
                    reject(new Error('Ошибка парсинга YAML: ' + error.message));
                }
            };

            reader.onerror = () => reject(new Error('Ошибка чтения файла'));
            reader.readAsText(file);
        });
    }
}