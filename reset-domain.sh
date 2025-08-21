#!/bin/bash

echo ""
echo "=========================================="
echo "   SUGGESTLY ELITE - Domain Reset Tool"
echo "=========================================="
echo ""

echo "This will reset all domain configurations and remove"
echo "all references to suggestlyg4plus.io from the project."
echo ""
echo "WARNING: This action cannot be undone!"
echo "A backup will be created before making changes."
echo ""

read -p "Are you sure you want to continue? (y/N): " confirm

if [[ $confirm =~ ^[Yy]$ ]]; then
    echo ""
    echo "Starting domain reset..."
    echo ""
    node reset-domain.js
    echo ""
    echo "Domain reset completed!"
    echo "Check the backup folder and domain-reset-report.json for details."
    echo ""
else
    echo ""
    echo "Domain reset cancelled."
    echo ""
fi


