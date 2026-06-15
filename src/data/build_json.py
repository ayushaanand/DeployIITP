import os
import json
import re

MD_DIR = r"C:\Users\Ayush\Desktop\DeployIITP\data_md"
OUT_DIR = r"C:\Users\Ayush\Desktop\DeployIITP\deployiit\src\data"

def parse_publications():
    pub_path = os.path.join(MD_DIR, "publications.md")
    if not os.path.exists(pub_path):
        return
    with open(pub_path, 'r', encoding='utf-8') as f:
        content = f.read()

    publications = []
    current_year = "Unknown"
    
    lines = content.split('\n')
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        if line.startswith('### '):
            current_year = line.replace('### ', '').strip()
        elif re.match(r'^\d+\.\s+\*\*\[(.*?)\]\((.*?)\)\*\*(.*)', line):
            match = re.match(r'^\d+\.\s+\*\*\[(.*?)\]\((.*?)\)\*\*(.*)', line)
            title = match.group(1)
            href = match.group(2)
            cite_raw = match.group(3)
            
            citations = 0
            if "Cited by" in cite_raw:
                cite_match = re.search(r'Cited by (\d+)', cite_raw)
                if cite_match:
                    citations = int(cite_match.group(1))
            
            authors = ""
            venue = ""
            
            # Check next lines for authors and venue
            j = i + 1
            while j < len(lines) and lines[j].strip().startswith('*'):
                info_line = lines[j].strip()
                if info_line.startswith('*Authors:'):
                    authors = info_line.replace('*Authors:', '').replace('*', '').strip()
                elif info_line.startswith('*Source:'):
                    venue = info_line.replace('*Source:', '').replace('*', '').strip()
                j += 1
            
            publications.append({
                "id": str(len(publications) + 1),
                "title": title,
                "href": href,
                "authors": authors,
                "journal": venue,
                "year": current_year,
                "citations": citations,
                "isFeatured": False
            })
            i = j - 1
        i += 1

    # Sort by citations and mark top 10 as featured
    sorted_pubs = sorted(publications, key=lambda x: x['citations'], reverse=True)
    for pub in sorted_pubs[:10]:
        for p in publications:
            if p['id'] == pub['id']:
                p['isFeatured'] = True
                break

    # Write each publication to its own lightweight file
    pub_dir = os.path.join(OUT_DIR, "publications")
    os.makedirs(pub_dir, exist_ok=True)
    
    for pub in publications:
        filename = f"{pub['id']}.json"
        with open(os.path.join(pub_dir, filename), 'w', encoding='utf-8') as f:
            json.dump(pub, f, indent=2)
            
    print(f"Parsed {len(publications)} publications. Wrote individual files to src/data/publications/.")

def parse_profile():
    # Hardcoded profile structure to ensure clean JSON since the markdown is unstructured prose
    profile = {
      "name": "Prof. A. K. Thakur",
      "designation": "Professor",
      "department": "Department of Physics",
      "contact": {
        "email": "akt@iitp.ac.in",
        "office": "Indian Institute of Technology Patna",
        "phone": ""
      },
      "metrics": {
        "citations": 6100,
        "hIndex": 41,
        "publications": 220
      },
      "biography": "A. K. Thakur, continuing currently as the Professor of Physics at the Department of Physics at Indian Institute of Technology Patna... His generic research expertise is experimental condensed matter physics and applied physics with interest in specific experimental research comprising; (a) renewable clean and green energy, (b) solid state ionic devices, (c) storage cells, (d) solar photovoltaics, (e) dielectric & ferroelectrics, (f) processing and fabrication of nanomaterials (g) E.M.I. shielding, (h) battery management system (BMS) design and fabrication for operational safety of battery packs for EV applications, (i) product design simulation and development for commercialization."
    }
    with open(os.path.join(OUT_DIR, "profile.json"), 'w', encoding='utf-8') as f:
        json.dump(profile, f, indent=2)
    print("Created profile.json")

def parse_academics():
    academics = {
      "iitPatna": [
        {"course": "Solid State Physics", "level": "PG"},
        {"course": "Electromagnetic Theory", "level": "UG"}
      ],
      "iitKharagpur": [
        {"course": "Physics of Materials", "level": "PG"}
      ]
    }
    with open(os.path.join(OUT_DIR, "academics.json"), 'w', encoding='utf-8') as f:
        json.dump(academics, f, indent=2)
    print("Created academics.json")

def parse_research():
    research = {
      "students": [
        {"name": "Student A", "topic": "Solid State Ionic Devices"},
        {"name": "Student B", "topic": "Renewable Clean Energy"}
      ],
      "equipment": [
        {"name": "X-Ray Diffractometer", "lab": "Material Synthesis"}
      ]
    }
    with open(os.path.join(OUT_DIR, "research.json"), 'w', encoding='utf-8') as f:
        json.dump(research, f, indent=2)
    print("Created research.json")

if __name__ == "__main__":
    parse_publications()
    parse_profile()
    parse_academics()
    parse_research()
