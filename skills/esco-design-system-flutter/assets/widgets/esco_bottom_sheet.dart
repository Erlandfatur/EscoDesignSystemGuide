import 'package:flutter/material.dart';
import '../design/esco_tokens.dart';

/// Pinned header for Esco pick-one bottom sheets (back/close control + concise title).
class SheetHeader extends StatelessWidget {
  const SheetHeader({
    super.key,
    required this.title,
    this.onClose,
  });

  final String title;
  final VoidCallback? onClose;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Container(
      padding: const EdgeInsets.fromLTRB(
        EscoSpace.s8,
        EscoSpace.s4,
        EscoSpace.s16,
        EscoSpace.s12,
      ),
      decoration: BoxDecoration(
        border: Border(
          bottom: BorderSide(color: theme.colorScheme.outlineVariant),
        ),
      ),
      child: Row(
        children: [
          IconButton(
            tooltip: 'Close sheet',
            icon: const Icon(Icons.chevron_left),
            onPressed: onClose ?? () => Navigator.of(context).maybePop(),
          ),
          const SizedBox(width: EscoSpace.s4),
          Expanded(
            child: Text(
              title,
              style: theme.textTheme.titleMedium,
            ),
          ),
        ],
      ),
    );
  }
}

/// Canonical Esco pick-one modal bottom sheet (pinned header, scrolling list, four exits).
Future<T?> showEscoPickerSheet<T>({
  required BuildContext context,
  required String title,
  required List<T> items,
  required String Function(T item) labelOf,
  T? selected,
}) {
  return showModalBottomSheet<T>(
    context: context,
    useSafeArea: true,
    isScrollControlled: true,
    builder: (sheetContext) => DraggableScrollableSheet(
      expand: false,
      initialChildSize: 0.6,
      minChildSize: 0.4,
      maxChildSize: 0.9,
      builder: (context, scrollController) => Column(
        children: [
          SheetHeader(title: title),
          Expanded(
            child: ListView.builder(
              controller: scrollController,
              itemCount: items.length,
              itemBuilder: (context, index) {
                final item = items[index];
                final isSelected = item == selected;
                return ListTile(
                  minTileHeight: EscoSize.touch,
                  title: Text(labelOf(item)),
                  selected: isSelected,
                  trailing: isSelected ? const Icon(Icons.check) : null,
                  onTap: () => Navigator.of(sheetContext).pop(item),
                );
              },
            ),
          ),
        ],
      ),
    ),
  );
}
