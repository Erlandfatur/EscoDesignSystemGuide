import 'package:flutter/material.dart';
import '../design/esco_tokens.dart';

/// Canonical Esco Mobile Form Field.
/// Places a visible label 8dp above a 52dp TextFormField and wraps both in MergeSemantics
/// so TalkBack and VoiceOver announce label and input as one control.
class EscoField extends StatelessWidget {
  const EscoField({
    super.key,
    required this.label,
    this.hint,
    this.help,
    this.controller,
    this.focusNode,
    this.validator,
    this.keyboardType,
    this.textInputAction = TextInputAction.next,
    this.maxLines = 1,
    this.required = false,
    this.enabled = true,
  });

  final String label;
  final String? hint;
  final String? help;
  final TextEditingController? controller;
  final FocusNode? focusNode;
  final FormFieldValidator<String>? validator;
  final TextInputType? keyboardType;
  final TextInputAction textInputAction;
  final int maxLines;
  final bool required;
  final bool enabled;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return MergeSemantics(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text.rich(
            TextSpan(
              text: label,
              children: required
                  ? [
                      TextSpan(
                        text: ' *',
                        style: TextStyle(color: theme.colorScheme.error),
                      ),
                    ]
                  : const [],
            ),
            style: theme.textTheme.bodyMedium?.copyWith(
              fontWeight: FontWeight.w600,
              color: theme.colorScheme.onSurface,
            ),
          ),
          const SizedBox(height: EscoSpace.s8),
          TextFormField(
            controller: controller,
            focusNode: focusNode,
            validator: validator,
            keyboardType: keyboardType,
            textInputAction: textInputAction,
            maxLines: maxLines,
            enabled: enabled,
            autovalidateMode: AutovalidateMode.onUserInteraction,
            decoration: InputDecoration(
              hintText: hint,
              helperText: help,
              errorMaxLines: 3,
            ),
          ),
        ],
      ),
    );
  }
}
