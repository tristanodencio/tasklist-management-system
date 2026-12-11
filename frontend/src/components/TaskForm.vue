
<script setup>
const props = defineProps({
  modelValue: {
    type: Object,
    required: true
  },
  submitLabel: {
    type: String,
    default: 'Save Task'
  }
})

const emit = defineEmits([
  'update:modelValue',
  'submit'
])

function updateField(field, value) {
  emit('update:modelValue', {
    ...props.modelValue,
    [field]: value
  })
}
</script>

<template>
  <form @submit.prevent="emit('submit')">
    <div>
      <label>Title</label>
      <input
        :value="modelValue.title"
        required
        maxlength="200"
        @input="updateField('title', $event.target.value)"
      />
    </div>

    <div>
      <label>Description</label>
      <textarea
        :value="modelValue.description"
        @input="updateField('description', $event.target.value)"
      />
    </div>

    <label>
      <input
        type="checkbox"
        :checked="modelValue.is_completed"
        @change="updateField('is_completed', $event.target.checked)"
      />
      Completed
    </label>

    <button type="submit">
      {{ submitLabel }}
    </button>
  </form>
</template>
