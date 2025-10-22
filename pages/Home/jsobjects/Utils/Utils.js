export default {
  property: "User Name",
	getGendersFromTable() { 
		const genders = GetGenders.data;
		return genders.map(g => ({
			label: g.gender,
			value: g.gender
		}))
	}
}
  function getGenderStats() { 
		const gendersStat = GendersStat.data;
		return gendersStat.map(g => ({
			label: g.gender,
			value: g.gender_count
		}))
	}
